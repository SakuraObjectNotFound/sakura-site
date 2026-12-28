"""Bilingual entry points, state restoration and explicit discussion handoff."""
import unittest
from pathlib import Path
from playwright.sync_api import expect
import reading_interface


class ProductEntry(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def test_first_visit_and_return(self):
        p = self.page
        p.add_init_script("Object.defineProperty(navigator,'language',{value:'zh-CN'})")
        p.goto(self.base + "/")
        expect(p.locator(".lang-switch")).to_have_text("用中文阅读")
        for width in (320, 390, 1024, 1440):
            p.set_viewport_size({"width": width, "height": 568})
            self.assertTrue(p.evaluate("document.documentElement.scrollWidth<=innerWidth"))
            expect(p.locator(".start-now a")).to_have_count(3)
            expect(p.locator(".start-now a").last).to_be_in_viewport()
        p.locator(".lang-switch").click()
        p.wait_for_url("**/zh/")
        p.locator(".lang-switch").click()
        p.wait_for_url(self.base + "/")
        expect(p.locator(".lang-switch")).to_have_text("中文")
        p.evaluate("""() => {
          localStorage.setItem('sakura:code-steps:v1',JSON.stringify(['java:net-change','java:uptime']));
          localStorage.setItem('sakura:last-path:v1','java');
        }""")
        p.goto(self.base + "/zh/")
        self.assertEqual(p.evaluate("localStorage.getItem('sakura:last-path:v1')"), "java")
        expect(p.locator("[data-recent-work] a").first).to_contain_text("2/3")
        expect(p.locator("[data-recent-work] a").first).to_be_in_viewport()

    def test_share_and_return_to_feed(self):
        p = self.page
        p.goto(self.base + "/zh/?feed=ai")
        expect(p.locator('[data-feed=ai]')).to_have_attribute("aria-pressed", "true")
        before = p.evaluate("history.length")
        p.click("[data-feed=energy]")
        self.assertEqual(p.evaluate("history.length"), before)
        row = p.locator('.feed-row:visible a').nth(2)
        link = row.get_attribute("href")
        row.click()
        p.wait_for_url("**"+link)
        p.go_back()
        expect(p.locator('[data-feed=energy]')).to_have_attribute("aria-pressed", "true")
        expect(row).to_be_focused()
        expect(row).to_be_in_viewport()

    def test_experiment_and_guest(self):
        p = self.page
        p.goto(self.base + "/zh/blog/gps-four-satellites/#experiment")
        inputs = p.locator('#experiment input[type=range]')
        inputs.first.press("ArrowRight")
        inputs.last.press("End")
        for prefix in ("", "/zh"):
            expect(p.locator("#experiment")).to_be_in_viewport()
            p.click(".lang-switch")
            p.wait_for_url(self.base + prefix + "/blog/gps-four-satellites/#experiment")
            expect(inputs.first).to_have_value("101")
            expect(inputs.last).to_have_value("160")
            expect(p.locator("#experiment output")).to_contain_text("220 m")
        p.locator("#experiment button").first.click()
        expect(inputs.first).to_have_value("100")
        expect(inputs.last).to_have_value("0")
        p.click("[data-prepare]")
        expect(p.locator("dialog[open] p")).to_contain_text("登录")
        p.click("[data-view-messages]")
        expect(p.locator("[data-community-login-tab]")).to_be_focused()

    def test_signed_in_quote_stays_private(self):
        p = self.page
        writes = []
        p.on("request",lambda r: writes.append(r.url) if r.method=="POST" else None)
        p.route("**/api/community/session", lambda r:r.fulfill(json={"member":1,"name":"Reader"}))
        p.goto(self.base + "/blog/gps-four-satellites/")
        p.click("[data-prepare]")
        p.fill("dialog[open] textarea", "Private draft")
        p.click("[data-view-messages]")
        reply = p.locator("[data-community-compose] textarea[name=body]")
        expect(reply).to_be_focused()
        expect(reply).to_have_value("")
        self.assertEqual(writes, [])

    def test_share_images_and_tool_policy(self):
        dist = Path(__file__).resolve().parents[1] / "dist"
        for lang, base in (("en",dist), ("zh",dist/"zh")):
            for path, name in (("blog/gps-four-satellites","gps"), ("blog/trace-a-loop","java"),
                               ("energy/solar","solar"), ("tool/energy/month","solar")):
                image = f"share/{name}-{lang}.jpg"
                self.assertTrue((dist/image).is_file())
                html = (base/path/"index.html").read_text(encoding="utf-8")
                for tag in ('property="og:image"', 'name="twitter:image"'):
                    self.assertIn(f'{tag} content="https://objectnotfound.top/{image}"',html)
            rule = "/tool/*" if lang=="en" else "/zh/tool/*"
            headers = (dist/"_headers").read_text().split("\n"+rule+"\n")[1].split("\n/")[0]
            self.assertIn("no-transform",headers)
            self.assertIn("connect-src 'none'",headers)
            self.assertIn("script-src 'self';",headers)
