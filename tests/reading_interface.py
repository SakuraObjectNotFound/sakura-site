"""Exercise search, language switching and local reading controls on the built site."""
from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import os
import re
import unittest

from playwright.sync_api import expect, sync_playwright

from guest_reading import StaticFiles


class ReadingInterface(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        dist = Path(__file__).resolve().parents[1] / "dist"
        if not (dist / "index.html").exists():
            raise RuntimeError("Run npm run build first.")
        server = ThreadingHTTPServer(("127.0.0.1", 0), partial(StaticFiles, directory=dist))
        Thread(target=server.serve_forever, daemon=True).start()
        cls.addClassCleanup(server.server_close)
        cls.addClassCleanup(server.shutdown)
        cls.base = f"http://127.0.0.1:{server.server_port}"
        pw = sync_playwright().start()
        cls.addClassCleanup(pw.stop)
        cls.browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
        cls.addClassCleanup(cls.browser.close)

    def setUp(self):
        self.page = self.browser.new_page(viewport={"width": 390, "height": 840},
                                          reduced_motion="reduce")
        self.addCleanup(self.page.close)
        self.page.set_default_timeout(4500)
        self.errors = []
        self.page.on("pageerror", lambda err: self.errors.append(str(err)))
        self.page.route("**/api/community/**", lambda r: r.abort())

    def tearDown(self):
        self.assertEqual(self.errors, [])

    def test_search_and_retry(self):
        page = self.page
        requests = []

        def fail_once(route):
            requests.append(route.request.url)
            if len(requests) == 1:
                route.fulfill(status=503)
            else:
                route.continue_()

        page.route("**/reader-index/zh.json", fail_once)
        page.goto(self.base + "/zh/")
        self.assertFalse(requests)
        page.keyboard.press("/")
        field = page.locator("#library-search")
        expect(field).to_be_focused()
        field.fill("朱自清")
        more = page.locator("[data-more-results]")
        expect(more).to_have_text("重试")
        expect(page.locator(".featured-card")).to_be_visible()
        more.click()
        results = page.locator("#library-results li a")
        expect(results.filter(has_text="背影")).to_have_attribute("href", re.compile("/zh/reading/"))
        field.fill("Java")
        expect(results).to_have_count(8)
        more.click()
        expect(results).to_have_count(16)
        field.fill("no-results-qzxz54")
        expect(page.locator("#library-results output")).to_contain_text("没有找到")
        field.press("Escape")
        expect(page.locator("#library-results")).to_be_hidden()
        self.assertNotIn("?q=", page.url)
        field.fill("ＭＣＰ")
        expect(results.first).to_be_visible()
        self.assertEqual(len(requests), 2)
        page.reload()
        expect(field).to_have_value("ＭＣＰ")
        expect(results.first).to_be_visible()

    def test_reader(self):
        page = self.page
        slug = "/blog/java-mcp-skills-introduction/"
        page.goto(self.base + "/zh" + slug)
        page.locator(".type-size").click()
        expect(page.locator(".type-size")).to_have_attribute("aria-pressed", "true")
        page.get_by_role("button", name="暂停计时").click()
        expect(page.get_by_role("button", name="恢复计时")).to_be_visible()
        page.get_by_role("button", name="收藏文章", exact=True).click()
        expect(page.get_by_role("button", name="已收藏", exact=True)).to_be_visible()
        page.context.grant_permissions(["clipboard-read", "clipboard-write"])
        page.locator(".copy-code").first.click()
        expect(page.locator(".copy-code").first).to_have_text("已复制")
        self.assertIn("SHIPPED", page.evaluate("navigator.clipboard.readText()"))
        page.locator(".post-mobile-toc summary").click()
        page.locator(".post-mobile-toc .toc a").nth(1).click()
        page.wait_for_function("() => document.querySelectorAll('.prose h2')[1].getBoundingClientRect().top <= 130")
        page.locator(".lang-switch").click()
        expect(page).to_have_url(re.compile(r"/blog/java-mcp-skills-introduction/#"))
        expect(page.locator("html")).to_have_attribute("lang", "en")
        expect(page.locator(".type-size")).to_have_attribute("aria-pressed", "true")
        expect(page.get_by_role("button", name="Resume timer")).to_be_visible()
        expect(page.get_by_role("button", name="Saved", exact=True)).to_be_visible()
        self.assertEqual(page.evaluate("location.hash.slice(1)"), page.locator(".prose h2").nth(1).get_attribute("id"))
        page.locator(".header-home").click()
        expect(page.locator(".reader-grid")).to_be_visible()
        page.locator(".front-search a").click()
        expect(page.locator(".reader-account li a").first).to_have_attribute("href", slug)

    def test_directory(self):
        page = self.page
        page.goto(self.base + "/zh/blog/")
        cards = page.locator("[data-article-grid] .post-card-link")
        expect(cards).to_have_count(24)
        page.locator("[data-article-more]").click()
        expect(cards).to_have_count(48)
        page.locator('[data-article-topic="Java"]').click()
        page.locator("[data-article-search]").fill("8 MiB")
        expect(cards.filter(has_text="压缩包")).to_have_count(1)
        page.locator(".site-search-link").click()
        expect(page.locator("#library-search")).to_be_focused()

    def test_reading_room_and_fallback(self):
        page = self.page
        page.goto(self.base + "/zh/reading/13-shouzhudaitu/")
        expect(page.locator("#reading-reflection")).to_contain_text("读后有感")
        expect(page.locator("#reading-question")).to_contain_text("思考")
        page.locator(".type-size").click()
        page.locator(".lang-switch").click()
        expect(page.locator("html")).to_have_attribute("lang", "en")
        expect(page.locator(".type-size")).to_have_attribute("aria-pressed", "true")
        page.goto(self.base + "/404.html")
        page.locator(".lang-switch").click()
        expect(page).to_have_url(self.base + "/zh/")

    def test_responsive_navigation(self):
        page = self.page
        page.goto(self.base + "/blog/java-mcp-skills-introduction/")
        page.locator("#theme-toggle").click()
        for width in [320, 361, 390, 411, 481, 540, 768, 1080, 1081, 1221, 1440]:
            page.set_viewport_size({"width": width, "height": 840})
            page.evaluate("() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))")
            overflow = page.evaluate("""() => ({
                width: document.body.scrollWidth,
                header: document.querySelector('.header-actions').getBoundingClientRect().right
            })""")
            self.assertLessEqual(max(overflow.values()), width, (width, overflow))


if __name__ == "__main__":
    unittest.main()
