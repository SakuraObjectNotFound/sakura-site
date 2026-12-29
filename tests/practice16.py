"""AI self-assessments keep their state in this tab across a language change."""
import unittest

from playwright.sync_api import expect
import reading_interface


class Practice16(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    tearDown = reading_interface.ReadingInterface.tearDown

    def setUp(self):
        reading_interface.ReadingInterface.setUp(self)
        self.page.set_viewport_size({"width": 320, "height": 640})

    def switch(self, lang):
        self.page.locator(".lang-switch").click()
        expect(self.page.locator("html")).to_have_attribute("lang", lang)
        self.assertNotIn("?", self.page.url)

    def test_direct_links_open_each_card(self):
        p = self.page
        for section, anchors in (
            ("lab", ("quiz-ranking-by-hand", "quiz-separate-shape-evidence", "quiz-schedule-timezone")),
            ("roles", ("role-java-integrator", "role-editor-evidence", "role-product-owner")),
        ):
            for anchor in anchors:
                with self.subTest(anchor=anchor):
                    p.goto(f"{self.base}/zh/ai/{section}/#{anchor}")
                    card = p.locator("#" + anchor)
                    for lang in ("zh-CN", "en"):
                        if lang == "en":
                            self.switch(lang)
                        expect(card.locator("fieldset")).to_be_visible()
                        expect(card.locator("summary")).to_be_in_viewport()
                        expect(p.locator(".practice details[open]")).to_have_count(1)
                        self.assertTrue(card.locator("label,summary,button").evaluate_all(
                            "a => a.every(e => e.offsetHeight >= 44 && e.getBoundingClientRect().right <= innerWidth+1)"))
                        self.assertEqual(p.evaluate("document.documentElement.scrollWidth"), 320)
            p.evaluate("id => location.hash=id", anchors[0])
            expect(p.locator("#" + anchors[0] + " fieldset")).to_be_visible()

    def test_selection_feedback_and_recheck(self):
        p = self.page
        p.add_init_script("""window.submissions=0;
            document.addEventListener('submit',e=>{if(e.target.matches('form[data-quiz]')) window.submissions++})""")
        p.goto(self.base + "/zh/ai/lab/")
        first, second, third = p.locator(".practice details").all()
        for card in (first, second, third):
            card.locator("summary").click()
        first.locator("input").nth(1).check()
        first.locator("button").click()
        second.locator("input").first.check()
        second.locator("button").click()
        third.locator("input").last.check()
        self.assertEqual(p.evaluate("window.submissions"), 2)
        self.switch("en")
        self.assertEqual(p.evaluate("window.submissions"), 0)
        expect(p.locator(".practice details[open]")).to_have_count(3)
        expect(first.locator("output")).to_contain_text("Correct.")
        expect(first.locator("input").nth(1)).to_be_checked()
        expect(second.locator("output")).to_have_text("Try again.")
        expect(second.locator("input").first).to_be_checked()
        expect(third.locator("input").last).to_be_checked()
        expect(third.locator("output")).to_be_empty()
        expect(third.locator("summary")).to_be_in_viewport()

        second.locator("input").last.check()
        first.locator("summary").click()
        self.switch("zh-CN")
        self.assertEqual(p.evaluate("window.submissions"), 0)
        expect(first.locator("fieldset")).to_be_hidden()
        expect(second.locator("output")).to_contain_text("重新核对")
        expect(second.locator("input").last).to_be_checked()
        second.locator("button").click()
        expect(second.locator("output")).to_contain_text("答对了")
        self.switch("en")
        expect(second.locator("output")).to_contain_text("explicit null")
        self.assertEqual(p.evaluate("window.submissions"), 0)
        p.reload()
        expect(p.locator(".practice input:checked")).to_have_count(0)
        expect(p.locator(".practice details[open]")).to_have_count(0)

    def test_role_progress_uses_existing_storage(self):
        p = self.page
        p.goto(self.base + "/zh/ai/roles/#role-java-integrator")
        first, second, third = p.locator(".practice details").all()
        first.locator("input").first.check()
        first.locator("summary").click()
        for card in (second, third):
            card.locator("summary").click()
            card.locator("input").last.check()
        for lang in ("en", "zh-CN"):
            self.switch(lang)
            expect(first.locator("fieldset")).to_be_hidden()
            expect(first.locator("input").first).to_be_checked()
            for card in (second, third):
                expect(card.locator("fieldset")).to_be_visible()
                expect(card.locator("input").last).to_be_checked()
            expect(p.locator(".practice input:checked")).to_have_count(3)
            self.assertFalse(p.evaluate("Object.keys(sessionStorage).some(k => k.endsWith(':practice'))"))


if __name__ == "__main__":
    unittest.main()
