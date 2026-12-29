"""Exercise in-page language handoff without putting answers in navigation URLs."""
import unittest
from urllib.parse import urlsplit

from playwright.sync_api import expect
import reading_interface


class Inline16(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    tearDown = reading_interface.ReadingInterface.tearDown

    def setUp(self):
        reading_interface.ReadingInterface.setUp(self)
        self.page.set_viewport_size({"width": 320, "height": 640})

    def article(self, slug, anchor):
        self.page.goto(f"{self.base}/zh/blog/{slug}/#{anchor}")
        expect(self.page.locator("#" + anchor)).to_be_visible()

    def switch(self):
        page = self.page
        old = urlsplit(page.url).path
        expected = old[3:] if old.startswith("/zh/") else "/zh" + old
        page.locator(".lang-switch").click()
        page.wait_for_url(self.base + expected + "*")
        self.assertFalse(urlsplit(page.url).query)
        self.assertFalse(page.evaluate("Object.keys(sessionStorage).some(k => k.startsWith('study:switch:inline:'))"))

    def test_science_controls(self):
        page = self.page
        box = page.locator("#experiment")
        controls = box.locator("input[type=range]")
        values = "inputs => inputs.map(input => input.value)"
        for slug in (
            "ai-context-and-examples", "ai-joint-review", "java-draft-token-ledger",
            "java-hybrid-search-replay", "java-retry-capacity", "java-classifier-operating-point",
            "java-inference-batch-budget", "bandwidth-and-latency", "pixels-and-photo-size",
            "gps-four-satellites", "why-wheels-turn-backwards", "qr-error-correction",
            "rare-events-false-alarms",
        ):
            with self.subTest(slug=slug):
                self.article(slug, "experiment")
                start = controls.evaluate_all(values)
                self.assertEqual(len(start), 2)
                for i in range(2):
                    control = controls.nth(i)
                    target = control.get_attribute("min" if start[i] == control.get_attribute("max") else "max")
                    control.fill(target)
                chosen = controls.evaluate_all(values)
                self.assertNotEqual(chosen, start)
                result = box.locator("output").inner_text()
                for _ in range(2):
                    self.switch()
                    expect(box).to_be_visible()
                    self.assertEqual(controls.evaluate_all(values), chosen)
                    if slug == "ai-context-and-examples":
                        self.assertEqual(box.locator("input[type=number]").evaluate_all(values), chosen)
                        expect(box.locator("output")).to_contain_text("4100 / 3200")
                expect(box.locator("output")).to_have_text(result)
                box.locator(".lab-top button").click()
                self.assertEqual(controls.evaluate_all(values), start)

    def test_retrieval(self):
        self.article("ai-search-to-answer", "retrieval")
        box = self.page.locator("#retrieval")
        field = box.locator("input")
        field.press("End")
        for phrase in ("Both charges", "两条依据都找齐了"):
            self.switch()
            expect(field).to_have_value("4")
            expect(box.locator(".metric-pair strong")).to_have_text(["100%", "50%"])
            expect(box.locator("[data-taken=true]")).to_have_count(4)
            expect(box.locator("#retrieval-note")).to_contain_text(phrase)
        field.press("ArrowLeft")
        self.switch()
        expect(box.locator(".metric-pair strong")).to_have_text(["50%", "33.3%"])

    def test_energy_plot(self):
        self.article("energy-storage-01-duration", "energy-plot")
        plot = self.page.locator("#energy-plot")
        plot.locator("[data-plan]").nth(1).click()
        expect(plot.locator("[aria-pressed=true]")).to_have_count(16)
        plot.locator('[data-col="1"][data-height="4"]').click()
        expect(plot.locator("[aria-pressed=true]")).to_have_count(15)
        for _ in range(2):
            self.switch()
            expect(plot.locator("[aria-pressed=true]")).to_have_count(15)
            expect(plot.locator('[data-col="1"][aria-pressed=true]')).to_have_count(3)
            expect(plot.locator("output")).to_contain_text("3.75 MWh")
        plot.locator('[data-col="4"][data-height="2"]').click()
        expect(plot.locator("output")).to_contain_text("超过 16 格")
        plot.locator("[data-plan]").last.click()
        self.switch()
        expect(plot.locator("[aria-pressed=true]")).to_have_count(0)

        self.article("energy-cloud-01-trace-a-reading", "energy-plot")
        receipts = plot.locator(".receipts input")
        receipts.first.check()
        receipts.last.check()
        for _ in range(2):
            self.switch()
            self.assertEqual(receipts.evaluate_all("a => a.map(x => x.checked)"), [True, False, True])

    def test_mail_display_does_not_submit(self):
        page = self.page
        page.add_init_script("""const save = Storage.prototype.setItem;
            window.mailWrites = 0;
            Storage.prototype.setItem = function(key, value) {
                if (key.startsWith('sakura:mail-lab:')) window.mailWrites++;
                return save.call(this, key, value);
            };""")
        self.article("ai-prompt-acceptance", "mail-lab")
        box = page.locator("#mail-lab")
        score = box.locator("[data-mail-score]")
        feedback = box.locator("[role=status]")
        box.locator("[data-answer=pending]").click()
        self.assertEqual(page.evaluate("window.mailWrites"), 1)
        self.switch()
        expect(feedback).to_contain_text("Correct.")
        expect(box.locator("[data-mail-next]")).to_be_visible()
        self.assertEqual(page.evaluate("window.mailWrites"), 0)
        box.locator("[data-mail-next]").click()
        box.locator("[data-answer=confirmed]").click()
        box.locator("[data-answer=assigned]").click()
        for phrase in ("核对海报", "check the poster"):
            self.switch()
            expect(box.locator("[data-mail]:visible b")).to_contain_text("二" if phrase == "核对海报" else "2")
            expect(box.locator("[data-answer=assigned]")).to_have_attribute("aria-pressed", "true")
            expect(feedback).to_contain_text(phrase)
            expect(score).to_contain_text("2/2")
            expect(score).to_contain_text("待复习" if phrase == "核对海报" else "Review")
            self.assertEqual(page.evaluate("window.mailWrites"), 0)
        page.once("dialog", lambda d: d.accept())
        box.locator("[data-mail-clear]").click()
        self.switch()
        expect(score).to_contain_text("0/2")
        expect(feedback).to_be_empty()
        expect(box.locator("[aria-pressed=true]")).to_have_count(0)

    def test_hints_follow_the_question(self):
        page = self.page
        self.article("energy-storage-17-meter-handover", "energy-check")
        box = page.locator("#energy-check")
        field = box.locator("[type=text]")
        field.fill("9.3")
        box.locator("summary").click()
        for _ in range(2):
            self.switch()
            expect(box.locator("details p")).to_be_visible()
            expect(field).to_have_value("9.3")
            self.assertNotIn("9.3", page.url)
        box.locator("[type=submit]").click()
        self.switch()
        expect(box.locator("[data-reveal]")).to_be_visible()
        expect(box.locator("details p")).to_be_visible()
        box.locator("[data-reveal]").click()
        box.locator("[data-retry]").click()
        self.switch()
        expect(box.locator("details p")).to_be_hidden()
        expect(field).to_be_empty()
        field.fill("33")
        box.locator("[type=submit]").click()
        self.switch()
        expect(box.locator("[data-result]")).to_have_text("Correct.")
        expect(box.locator("[data-why]")).to_be_visible()
        expect(field).to_be_disabled()


if __name__ == "__main__":
    unittest.main()
