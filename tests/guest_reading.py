"""Browser regression for short guest visits. Run after npm run build with Python Playwright and Chromium."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
import os
import unittest

from playwright.sync_api import expect, sync_playwright


class StaticFiles(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


class GuestReading(unittest.TestCase):
    def test_short_visit_and_local_bookmark(self):
        dist = Path(__file__).resolve().parents[1] / "dist"
        self.assertTrue((dist / "index.html").exists(), "Build the site first.")
        with ThreadingHTTPServer(("127.0.0.1", 0), partial(StaticFiles, directory=dist)) as server:
            Thread(target=server.serve_forever, daemon=True).start()
            try:
                self.check_profile(f"http://127.0.0.1:{server.server_port}")
            finally:
                server.shutdown()

    def check_profile(self, base):
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
            page = browser.new_page()
            calls = []

            def community(route):
                path = route.request.url.split("/api/community/")[1]
                calls.append(path)
                if path == "session":
                    route.fulfill(json={"name": None})
                else:
                    route.abort()

            page.route("**/api/community/**", community)
            page.goto(base + "/zh/")
            expect(page.get_by_text("本机阅读偏好", exact=True)).to_be_visible()
            article = page.locator("[data-public-feed] a.featured-card").get_attribute("href")
            self.assertTrue(article)
            page.goto(base + article)
            page.get_by_role("button", name="收藏文章", exact=True).click()
            expect(page.get_by_role("button", name="已收藏", exact=True)).to_be_visible()
            page.locator(".post-header").scroll_into_view_if_needed()
            page.mouse.wheel(0, 80)
            page.wait_for_timeout(2200)
            page.goto(base + "/account/#reader")
            expect(page.get_by_role("heading", name="Saved articles (1)")).to_be_visible()
            expect(page.get_by_role("heading", name="Recently read (1)")).to_be_visible()
            page.once("dialog", lambda dialog: dialog.accept())
            page.get_by_role("button", name="Clear reading history").click()
            expect(page.get_by_role("heading", name="Recently read (0)")).to_be_visible()
            expect(page.get_by_role("heading", name="Saved articles (1)")).to_be_visible()
            self.assertEqual(calls, ["session"])
            browser.close()


if __name__ == "__main__":
    unittest.main()
