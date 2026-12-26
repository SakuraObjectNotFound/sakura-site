"""Walk the public learning paths, including real in-browser edits and checks."""
import unittest
from playwright.sync_api import expect
import reading_interface


class BeginnerPaths(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def run_exercise(self, status):
        page = self.page
        page.click("#lab-run")
        expect(page.locator("#lab-run")).to_be_visible(timeout=65000)
        self.assertEqual(page.get_attribute("#lab-state", "data-status"), status,
                         page.locator("#lab-state").inner_text()[:150])

    def width_ok(self):
        self.assertTrue(self.page.evaluate(
            "() => document.documentElement.scrollWidth <= innerWidth + 1"), self.page.url)

    def study_java(self, prefix, width):
        p = self.page
        p.set_viewport_size({"width": width, "height": 830})
        p.goto(self.base + prefix + "/")
        p.locator('.start-routes a[href$="/learn/#java"]').click()
        expect(p.locator("#java")).to_be_visible()
        expect(p.locator('[data-path-choice="java"] [data-total]')).to_have_text("0/3")
        self.width_ok()
        p.click("#java [data-continue]")
        changes = [
            ("net-change", "return 0;", "return total;", 6),
            ("uptime", "return run;", "return best;", 6),
            ("first-repeat", "seen.add(id);", "if (seen.contains(id)) return i;\n            seen.add(id);", 7)
        ]
        for index, (name, old, new, cases) in enumerate(changes):
            expect(p.locator("#lab-task")).to_have_value(name)
            expect(p.locator("#lab-mode")).to_have_value("java")
            expect(p.locator("#lab-course")).to_contain_text(f"{index + 1}/3")
            editor = p.locator(".cm-content")
            expect(editor).to_contain_text(old, timeout=20000)
            self.width_ok()
            self.run_exercise("miss")
            before = editor.inner_text()
            editor.click()
            p.keyboard.press("Control+a")
            p.keyboard.insert_text(before.replace(old, new))
            self.run_exercise("pass")
            expect(p.locator("#lab-rows tr[data-result=pass]")).to_have_count(cases)
            expect(p.locator("#lab-progress")).to_contain_text(f"{index + 1}/3")
            self.width_ok()
            if index == 0:
                p.click("#lab-save")
                p.reload()
                expect(editor).to_contain_text(new, timeout=20000)
                p.click("#lab-course")
                expect(p.locator('[data-path-choice="coding"] [data-total]')).to_have_text("0/3")
                expect(p.locator("#java [data-continue]")).to_have_attribute(
                    "href", prefix + "/ai/lab/code/?path=java#uptime/java")
                p.click("#java [data-continue]")
            else:
                p.click("#lab-next")
        expect(p.locator("#java")).to_be_visible()
        expect(p.locator('[data-path-choice="java"] [data-total]')).to_have_text("3/3")
        expect(p.locator('[data-path-choice="coding"] [data-total]')).to_have_text("0/3")
        p.click("a.lang-switch")
        expect(p.locator("#java")).to_be_visible()
        expect(p.locator('[data-path-choice="java"] [data-total]')).to_have_text("3/3")
        p.click(".java-bridge")
        expect(p.locator('article a[href$="/ai/lab/code/#scratch/java"]').first).to_be_visible()

    def test_java_zh(self):
        self.study_java("/zh", 1280)

    def test_java_en(self):
        self.study_java("", 360)

    def test_back_to_java_catalogue(self):
        p = self.page
        p.goto(self.base + "/zh/blog/")
        p.click('[data-article-topic="Java"]')
        expect(p.locator('[data-article-more]')).to_be_visible()
        p.click('[data-article-more]')
        items = p.locator('[data-article-grid] .article-result')
        expect(items).to_have_count(48)
        card = items.nth(41).locator("a").first
        href = card.get_attribute("href")
        card.click()
        expect(p.locator("article h1").first).to_be_visible()
        p.go_back()
        expect(items).to_have_count(48)
        expect(card).to_have_attribute("href", href)
        expect(card).to_be_in_viewport()


    def test_search_and_language_switch_keep_java(self):
        p = self.page
        p.set_viewport_size({"width": 1280, "height": 830})
        p.goto(self.base + "/zh/")
        p.fill("#library-search", "Java 入门")
        p.locator('#library-results a[href$="/learn/#java"]').first.click()
        p.click("#java [data-continue]")
        editor = p.locator(".cm-content")
        expect(editor).to_contain_text("total", timeout=15000)
        editor.click()
        p.keyboard.press("Control+a")
        p.keyboard.insert_text("// my unsaved Java experiment")
        p.click("a.lang-switch")
        expect(p.locator("#lab-mode")).to_have_value("java")
        expect(editor).to_have_text("// my unsaved Java experiment", timeout=15000)
        expect(p.locator("#lab-course")).to_have_attribute("href", "/learn/#java")
