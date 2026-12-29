"""Bilingual energy workflows use only temporary browser contexts and public fixtures."""
import json
from pathlib import Path
import unittest

from playwright.sync_api import expect

import reading_interface


class EnergyFollowup(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    tearDown = reading_interface.ReadingInterface.tearDown

    def setUp(self):
        context = self.browser.new_context(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
        self.addCleanup(context.close)
        context.set_default_timeout(6500)
        context.route("**/api/community/**", lambda route: route.abort())
        self.errors = []
        context.on("page", lambda page: page.on("pageerror", lambda err: self.errors.append(str(err))))
        self.page = context.new_page()

    def second_tab(self, path):
        q = self.page.context.new_page()
        q.goto(self.base + path)
        return q

    def test_question_and_lesson_do_not_splice_answers(self):
        p = self.page
        p.goto(self.base + "/zh/energy/practice/#storage-01")
        q = self.second_tab("/blog/energy-storage-01-duration/#energy-check")
        selector = "[data-check=storage-01] input[type=text]"
        a, b = p.locator(selector), q.locator(selector)
        for choice, result in [("here", "12"), ("other", "8")]:
            p.bring_to_front()
            a.fill("1")
            expect(b).to_have_value("1")
            q.bring_to_front()
            b.fill("8")
            p.bring_to_front()
            expect(a).to_have_value("1")
            a.press("End")
            p.keyboard.insert_text("2")
            expect(a).to_have_value("12")
            expect(b).to_have_value("8")
            card = p.locator("[data-check=storage-01]")
            expect(card.locator("[data-save-note]")).to_contain_text("12")
            expect(card.locator("[data-save-note]")).to_contain_text("8")
            card.locator("[data-use-" + choice + "]").click()
            expect(a).to_have_value(result)
            expect(b).to_have_value(result)
            p.reload()
            expect(a).to_have_value(result)
            q.locator("h1").first.click()
        p.locator(".lang-switch").click()
        p.wait_for_url(self.base + "/energy/practice/#storage-01")
        expect(a).to_have_value("8")

    def test_quota_retry_and_earned_credit(self):
        p = self.page
        p.set_viewport_size({"width": 320, "height": 640})
        p.goto(self.base + "/zh/energy/practice/#market-01")
        card = p.locator("[data-check=market-01]")
        counter = p.locator("[data-resume=market]")
        field = card.locator("input[type=text]")
        field.fill("312")
        p.evaluate("""() => {
            const original = Storage.prototype.setItem;
            Storage.prototype.setItem = function(k,v){
              if (k === 'energy:1:market-01' && JSON.parse(v).passed) {
                Storage.prototype.setItem = original;
                throw new DOMException('Full','QuotaExceededError');
              }
              return original.call(this,k,v);
            };
        }""")
        card.locator("[type=submit]").click()
        expect(card.locator("[data-result]")).to_contain_text("答对")
        expect(card.locator("[data-save-note]")).to_contain_text("未能保存")
        expect(counter).to_contain_text("1/17")
        p.locator("[data-room] select").select_option("market-02")
        p.locator("[data-save-list] a").click()
        expect(card).to_be_visible()
        card.locator("[data-save-again]").click()
        expect(card.locator("[data-save-panel]")).to_be_hidden()
        expect(p.locator("[data-save-list]")).to_be_hidden()
        p.locator(".lang-switch").click()
        p.wait_for_url(self.base + "/energy/practice/#market-01")
        expect(card.locator("[data-result]")).to_contain_text("Correct")
        card.locator("[data-retry]").click()
        expect(field).to_have_value("")
        expect(counter).to_contain_text("1/17")
        field.fill("123")
        card.locator("[type=submit]").click()
        card.locator("[data-reveal]").click()
        p.reload()
        expect(counter).to_contain_text("1/17")
        card.locator("[data-retry]").click()
        field.fill("312")
        card.locator("[type=submit]").click()
        expect(counter).to_contain_text("1/17")
        p.once("dialog", lambda dialog: dialog.dismiss())
        card.locator("[data-clear-check]").click()
        expect(counter).to_contain_text("1/17")
        p.once("dialog", lambda dialog: dialog.accept())
        card.locator("[data-clear-check]").click()
        expect(counter).to_contain_text("0/17")

    def test_remote_changes_invalidate_local_verdict(self):
        p = self.page
        p.goto(self.base + "/zh/energy/station/#step-1")
        step = p.locator('[data-site=cold] [data-step="0"]')
        for i, value in enumerate(["40.5", "45", "50"]):
            step.locator("input").nth(i).fill(value)
        step.locator("select").select_option("C")
        step.locator("[type=submit]").click()
        expect(p.locator("[data-meter]")).to_contain_text("1 / 6")
        q = self.second_tab("/energy/station/#step-1")
        q.locator("[data-site=cold] [name=delivered]").fill("99")
        expect(step.locator("input").first).to_have_value("99")
        expect(step.locator("[data-mark]").first).to_have_text("")
        expect(step.locator("[data-note]")).to_contain_text("重新核对")
        expect(p.locator("[data-meter]")).to_contain_text("0 / 6")
        step.locator("input").first.fill("40.5")
        step.locator("[type=submit]").click()
        expect(p.locator("[data-meter]")).to_contain_text("1 / 6")

    def test_solar_export_choice_never_republishes_an_old_copy(self):
        p = self.page
        p.goto(self.base + "/zh/energy/solar/")
        p.locator("[name=supply]").fill("135")
        p.locator("[name=cabinet]").select_option("C")
        q = self.second_tab("/energy/solar/")
        expect(q.locator("[name=supply]")).to_have_value("135")
        q.locator("[name=supply]").fill("150")
        q.locator("[name=cabinet]").select_option("B")
        expect(p.locator("[data-version]").first).to_contain_text("已更新")
        p.locator("[data-export]").click()
        with p.expect_download() as latest:
            p.locator("[data-latest]").click()
        record = json.loads(latest.value.path().read_text("utf-8"))
        self.assertEqual(record["entries"]["supply"], "150")
        self.assertEqual(record["entries"]["cabinet"], "B")
        q.once("dialog", lambda dialog: dialog.accept())
        q.locator("[data-reset]").click()
        expect(p.locator("[data-version]").first).to_contain_text("已清空")
        p.locator("[data-export]").click()
        expect(p.locator("[data-latest]")).to_be_hidden()
        with p.expect_download() as old:
            p.locator("[data-older]").click()
        self.assertIn("older-copy", old.value.suggested_filename)
        self.assertEqual(json.loads(old.value.path().read_text("utf-8"))["entries"]["supply"], "135")
        p.reload()
        expect(p.locator("[name=supply]")).to_have_value("")

    def test_meter_replacement_preserves_download(self):
        p = self.page
        p.set_viewport_size({"width": 1280, "height": 860})
        p.goto(self.base + "/zh/tool/energy/month/")
        files = Path(__file__).resolve().parents[1] / "src/data/solar"
        p.set_input_files("#source", files / "aug-complete.csv")
        expect(p.locator("#clean")).to_be_enabled()
        p.select_option("#unit", "C")
        p.click("#contract [type=submit]")
        expect(p.locator("#meter")).to_be_enabled()
        p.set_input_files("#meter", files / "aug-meter.csv")
        status = p.locator("[data-status=meter]")
        expect(status).to_contain_text("2525.82")

        def download():
            with p.expect_download() as item:
                p.click("#export")
            return item.value.path().read_bytes()

        original = download()
        self.assertEqual(len(original.splitlines()), 2977)
        self.assertEqual(len(original.splitlines()[0].split(b",")), 25)
        p.set_input_files("#meter", {"name": "bad.csv", "mimeType": "text/csv", "buffer": b"bad,header\n1,2"})
        expect(p.locator("#meter-notice")).to_contain_text("已保留")
        expect(status).to_contain_text("aug-meter.csv")
        expect(status).to_contain_text("2525.82")
        self.assertEqual(download(), original)
        p.click("#contract [type=submit]")
        expect(status).to_contain_text("2525.82")
        self.assertEqual(download(), original)
        replacement = (files / "aug-meter.csv").read_bytes().replace(b",18.75,", b",19.75,", 1)
        p.set_input_files("#meter", {"name": "updated.csv", "mimeType": "text/csv", "buffer": replacement})
        expect(status).to_contain_text("updated.csv")
        expect(status).not_to_contain_text("2525.82")
        expect(p.locator("#meter-notice")).to_be_hidden()
        self.assertNotEqual(download(), original)
        p.select_option("#unit", "B")
        expect(p.locator("#export")).to_be_disabled()
        expect(status).not_to_contain_text("2525.82")

    def test_switch_hub_language(self):
        p = self.page
        p.set_viewport_size({"width": 320, "height": 640})
        p.goto(self.base + "/zh/energy/")
        search = p.locator("[data-energy-search]")
        p.select_option("[data-mw]", "0.5")
        p.locator("[data-duration]").fill("3")
        search.fill("需量")
        visible = p.locator("[data-series] li:visible")
        matches = visible.evaluate_all("nodes=>nodes.map(el=>el.id).sort()")
        self.assertGreaterEqual(len(matches), 3)
        for path in ["/energy/", "/zh/energy/"]:
            search.evaluate("el=>el.scrollIntoView({block:'center'})")
            p.locator(".lang-switch").click()
            expect(p).to_have_url(self.base + path)
            expect(search).to_have_value("需量")
            expect(search).to_be_in_viewport()
            expect(p.locator("[data-demand]")).to_contain_text("0.5 MW × 3 h = 1.5 MWh")
            self.assertEqual(visible.evaluate_all("nodes=>nodes.map(el=>el.id).sort()"), matches)
        q = self.second_tab("/energy/")
        expect(q.locator("[data-energy-search]")).to_have_value("")
        expect(q.locator("[data-demand]")).to_contain_text("1 MW × 2 h = 2 MWh")
