"""Protect local work and retain context in both languages."""
import unittest

from playwright.sync_api import expect

import reading_interface


class ProductFollowup(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def test_json_download_or_cancel(self):
        p = self.page
        p.goto(self.base + "/zh/tool/json/")
        raw = '{"z":"demo-private-原文","a":2}'
        p.locator("#json-input").fill(raw)
        p.locator("#sort-json").click()
        result = p.locator("#json-output").input_value()
        self.assertTrue(result.startswith('{\n  "a"'))
        for trigger in ("#load-sample", "#clear-json", ".lang-switch"):
            p.locator(trigger).click()
            p.locator("[data-json-cancel]").click()
            expect(p.locator("#json-input")).to_have_value(raw)
            expect(p.locator("#json-output")).to_have_value(result)
        self.assertNotIn("demo-private", p.evaluate("JSON.stringify([localStorage,sessionStorage,location.href])"))
        p.locator(".lang-switch").click()
        for kind, content in [("input", raw), ("output", result)]:
            with p.expect_download() as saved:
                p.locator(f"[data-json-download={kind}]").click()
            self.assertEqual(saved.value.path().read_text(encoding="utf-8"), content)
        p.locator("[data-json-continue]").click()
        expect(p).to_have_url(self.base + "/tool/json/")
        expect(p.locator("#json-input")).to_have_value("")
        p.locator(".lang-switch").click()
        expect(p).to_have_url(self.base + "/zh/tool/json/")

    def test_quiz_drafts_and_history(self):
        p = self.page
        p.goto(self.base + "/zh/")
        p.evaluate("""() => {
          for (const lang of ['java','ts','js:solo'])
            localStorage.setItem('sakura:code:v1:uptime:'+lang, 'draft');
          localStorage.setItem('sakura:draft-path:v1:uptime:java','java');
        }""")
        p.reload()
        links = p.locator(".streak-links")
        expect(links.locator("a")).to_have_count(3)
        expect(links.locator('[href$="?path=java#uptime/java"]')).to_contain_text("Java 草稿")
        expect(links.locator('[href$="#uptime/ts"]')).to_contain_text("TypeScript")
        expect(links.locator("a").last).to_contain_text("Python")
        answer = p.locator('[data-streak="3"]')
        answer.click()
        links.locator('[href$="#uptime/ts"]').click()
        p.wait_for_url("**/ai/lab/code/#uptime/ts")
        p.go_back()
        expect(answer).to_have_attribute("aria-pressed", "true")
        expect(p.locator(".quick-quiz output")).to_contain_text("答对了")
        self.assertIsNone(p.evaluate("localStorage.getItem('sakura:code-steps:v1')"))
        p.goto(self.base + "/?study=solo")
        expect(answer).to_have_attribute("aria-pressed", "false")
        expect(links.locator("a")).to_have_count(2)
        expect(links.locator("a").first).to_contain_text("Resume JavaScript draft")

    def test_feed_switch_in_place(self):
        p = self.page
        p.set_viewport_size({"width": 320, "height": 568})
        p.goto(self.base + "/zh/")
        tab = p.locator("[data-feed=energy]")
        tab.click()
        for prefix in ["", "/zh"]:
            p.locator("#recent-posts").evaluate("el=>el.scrollIntoView()")
            p.locator(".lang-switch").click()
            expect(p).to_have_url(self.base + prefix + "/?feed=energy#recent-posts")
            expect(tab).to_have_attribute("aria-pressed", "true")
            expect(tab).to_be_in_viewport(ratio=1)
            expect(p.locator(".feed-row:visible").first).to_be_in_viewport()
        p.evaluate("scrollTo(0,0)")
        p.locator(".lang-switch").click()
        expect(p).to_have_url(self.base + "/?feed=energy")
        self.assertEqual(p.evaluate("scrollY"), 0)

    def test_registration_waits_for_configuration(self):
        p = self.page
        pending = []
        p.route("**/api/community/session*", lambda r: r.fulfill(json={"name": None}))
        p.route("**/api/community/config*", lambda r: pending.append(r))
        for prefix in ["/zh", ""]:
            p.goto(self.base + prefix + "/account/?view=register#account")
            form = p.locator("[data-community-register]")
            expect(p.locator("[data-community-registration-check]")).to_be_visible()
            expect(form).to_be_hidden()
            expect(form.locator("[type=submit]")).to_be_disabled()
            pending.pop().fulfill(json={})
            retry = p.locator("[data-community-retry-config]")
            expect(retry).to_be_visible()
            with p.expect_request("**/api/community/config*"):
                retry.click()
            pending.pop().fulfill(json={"emailRequired": True})
            expect(form.locator("[name=email]")).to_be_visible()
            expect(form.locator("[name=email_code]")).to_be_visible()
            expect(form.locator("[type=submit]")).to_be_enabled()

    def test_fallback_search(self):
        for prefix, title in [("/zh", "找不到这个页面"), ("", "Page not found")]:
            p = self.page
            p.goto(self.base + prefix + "/404.html")
            expect(p.locator(".not-found h1")).to_have_text(title)
            p.locator(".not-found a").first.click()
            expect(p).to_have_url(self.base + prefix + "/#library-search")
            expect(p.locator("#library-search")).to_be_focused()
