"""Check the persistent home link on the built site with Python Playwright and Chromium."""
from functools import partial
from http.server import ThreadingHTTPServer
import os
import re
from pathlib import Path
from threading import Thread
import unittest
from urllib.parse import urlsplit

from playwright.sync_api import expect, sync_playwright
from guest_reading import StaticFiles


class NavigationFiles(StaticFiles):
    def end_headers(self):
        if self.path.startswith(("/tool/", "/play/", "/zh/tool/", "/zh/play/")):
            headers = (Path(self.directory) / "_headers").read_text(encoding="utf-8")
            path = urlsplit(self.path).path
            rule = next(block for block in re.split(r"\n(?=/)", headers)
                        if path.startswith(block.splitlines()[0].rstrip("*")))
            policy = re.search(r"Content-Security-Policy: (.*)", rule)[1]
            self.send_header("Content-Security-Policy", policy)
        super().end_headers()


class SiteNavigation(unittest.TestCase):
    def test_mobile_menu_survives_initial_show_and_closes_when_restored(self):
        dist = Path(__file__).resolve().parents[1] / "dist"
        with ThreadingHTTPServer(("127.0.0.1", 0), partial(NavigationFiles, directory=dist)) as server:
            Thread(target=server.serve_forever, daemon=True).start()
            try:
                with sync_playwright() as playwright:
                    browser = playwright.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
                    page = browser.new_page(viewport={"width": 320, "height": 600})
                    page.route("**/api/community/session", lambda route: route.fulfill(json={"name": None}))
                    page.add_init_script("""document.addEventListener('DOMContentLoaded', () => {
                        document.getElementById('nav-toggle').click();
                        window.addEventListener('pageshow', () => { window.firstShow = true; }, {once:true});
                    });""")
                    for home in ("/", "/zh/"):
                        page.goto(f"http://127.0.0.1:{server.server_port}" + home)
                        page.wait_for_function("window.firstShow === true")
                        toggle = page.locator("#nav-toggle")
                        expect(toggle).to_have_attribute("aria-expanded", "true")
                        expect(page.locator(f"#site-nav a[href='{home}play/']")).to_be_visible()
                        page.evaluate("window.dispatchEvent(new PageTransitionEvent('pageshow',{persisted:true}))")
                        expect(toggle).to_have_attribute("aria-expanded", "false")
                    browser.close()
            finally:
                server.shutdown()

    def test_return_from_tools_and_games(self):
        dist = Path(__file__).resolve().parents[1] / "dist"
        self.assertTrue((dist / "tool/json/index.html").is_file(), "Build the site first.")
        with ThreadingHTTPServer(("127.0.0.1", 0), partial(NavigationFiles, directory=dist)) as server:
            Thread(target=server.serve_forever, daemon=True).start()
            try:
                with sync_playwright() as playwright:
                    browser = playwright.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
                    base = f"http://127.0.0.1:{server.server_port}"
                    for width in (320, 1280):
                        page = browser.new_page(viewport={"width": width, "height": 600}, reduced_motion="reduce")
                        page.route("**/api/community/session", lambda route: route.fulfill(json={"name": None}))
                        for home, section in ((home, home + route) for home in ("/", "/zh/") for route in ("tool/", "play/")):
                            page.goto(base + home)
                            if width == 320:
                                page.locator("#nav-toggle").click()
                            page.locator(f"#site-nav a[href='{section}']").click()
                            for path in ([section, section + "json/"] if section.endswith("/tool/") else
                                         [section, section + "2048/", section + "light-garden/"]):
                                page.goto(base + path)
                                page.evaluate("window.scrollTo(0, document.body.scrollHeight)")
                                link = page.locator(".header-home")
                                expect(link).to_be_in_viewport()
                                expect(link).to_have_attribute("href", home)
                                if width == 320:
                                    page.locator("#nav-toggle").click()
                                    expect(page.locator(f"#site-nav a[href='{section}']")).to_be_visible()
                                    page.keyboard.press("Escape")
                                    expect(page.locator("#nav-toggle")).to_be_focused()
                                link.click()
                                self.assertEqual(urlsplit(page.url).path, home)
                        page.close()
                    browser.close()
            finally:
                server.shutdown()


if __name__ == "__main__":
    unittest.main()
