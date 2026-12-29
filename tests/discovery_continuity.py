"""Search aliases, task switching and list restoration. Run against a built site."""
import unittest
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import expect

import reading_interface


class DiscoveryContinuity(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def test_tool_destinations(self):
        p = self.page
        p.set_viewport_size({"width": 1366, "height": 808})
        for prefix in ("/zh", ""):
            p.goto(self.base + prefix + "/tool/")
            local = p.locator("#tool-search-input")
            header = p.locator("#library-search")
            for term, path in [
                ("光储收益", "energy/month/#bill"),
                ("光储 收益", "energy/month/#bill"),
                ("JSON formatter", "json/"),
                ("JSON pretty print", "json/"),
                ("JSON 格式化", "json/"),
            ]:
                target = self.base + prefix + "/tool/" + path
                local.fill(term)
                first = p.locator("[data-tool-card]:visible a").first
                self.assertEqual(first.evaluate("a=>a.href"), target)
                header.fill(term)
                for scope in ("all", "tools"):
                    if scope == "tools":
                        p.locator("[data-scope=tools]").click()
                    links = p.locator("#library-results li a")
                    expect(links.first).to_be_visible()
                    self.assertIn(target, links.evaluate_all("a=>a.slice(0,3).map(x=>x.href)"))
                header.press("Escape")

    def test_shortcut_ownership(self):
        p = self.page
        p.set_viewport_size({"width": 1366, "height": 808})
        p.goto(self.base + "/zh/tool/")
        expect(p.locator("kbd:visible").filter(has_text="/")).to_have_count(1)
        local = p.locator("#tool-search-input")
        p.locator("main h1").click()
        p.keyboard.press("/")
        expect(local).to_be_focused()
        local.press("/")
        expect(local).to_have_value("/")
        p.locator("main h1").click()
        p.evaluate("""document.body.dispatchEvent(new KeyboardEvent("keydown",
                    {key:"/",bubbles:true,isComposing:true}))""")
        expect(local).not_to_be_focused()
        expect(p.locator("#library-search")).not_to_be_focused()

    def test_bilingual_bank(self):
        p = self.page
        p.goto(self.base + "/zh/ai/lab/algorithms/?q=二分查找&lang=java")
        for term, total, first in [("二分查找", 25, "005"), ("binary search", 25, "005"),
                                    ("滑动窗口", 35, "004"), ("sliding window", 35, "004")]:
            p.locator("#bank-find").fill(term)
            for _ in range(2):
                p.locator("[data-language-switch]").first.click()
                expect(p.locator("#bank-total")).to_contain_text(str(total))
                expect(p.locator("#bank-find")).to_have_value(term)
                expect(p.locator("#bank-mode")).to_have_value("java")
                expect(p.locator(".bank-list .serial").first).to_have_text(first)
        p.locator("#bank-find").fill("NotACategory")
        p.locator("[data-language-switch]").first.click()
        expect(p.locator("#bank-none")).to_be_visible()
        expect(p.locator("#bank-find")).to_have_value("NotACategory")

    def test_reading_back_after_load_more(self):
        p = self.page
        for width in (390, 1366):
            p.set_viewport_size({"width": width, "height": 844})
            p.goto(self.base + "/zh/reading/?q=苏轼")
            p.locator("[data-search-results] [data-more]").click()
            links = p.locator("[data-search-results] li a")
            chosen = links.nth(32)
            path = chosen.get_attribute("href")
            chosen.click()
            p.wait_for_url(self.base + urlsplit(path).path)
            p.go_back()
            expect(chosen).to_be_in_viewport()
            expect(chosen).to_be_focused()
            self.assertEqual(chosen.get_attribute("href"), path)
            p.keyboard.press("Tab")
            expect(links.nth(33)).to_be_focused()
            p.locator("[data-search-box] [data-clear]").click()
            expect(links).to_have_count(0)
            self.assertNotIn("q", parse_qs(urlsplit(p.url).query))

    def test_global_search_return_preserves_local_filter(self):
        p = self.page
        p.set_viewport_size({"width": 1366, "height": 808})
        for path, local in [("/zh/", None), ("/zh/tool/?q=PDF", "PDF"),
                            ("/zh/reading/?q=苏轼", "苏轼")]:
            p.goto(self.base + path)
            field = p.locator("#library-search")
            field.fill("Java 线程池")
            tab = p.locator("#library-results [data-scope=articles]")
            tab.click()
            links = p.locator("#library-results li a")
            expect(links).to_have_count(2)
            first = links.first.get_attribute("href")
            field.press("Enter")
            p.wait_for_url(self.base + first)
            p.go_back()
            expect(field).to_have_value("Java 线程池")
            expect(tab).to_have_attribute("aria-pressed", "true")
            expect(links.first).to_be_focused()
            p.keyboard.press("ArrowDown")
            expect(links.nth(1)).to_be_focused()
            self.assertNotIn("q", parse_qs(urlsplit(p.url).query))
            if local:
                expect(p.locator("#tool-search-input, #reading-query")).to_have_value(local)
            p.locator("[data-clear-query]").click()
            expect(field).to_have_value("")
            self.assertIsNone(p.evaluate("history.state?.libraryReturn"))


if __name__ == "__main__":
    unittest.main()
