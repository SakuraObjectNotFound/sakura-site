"""Run real offline exercise programs through the built, bilingual site."""
import os
import unittest

from playwright.sync_api import expect

import reading_interface


class LocalRuntimes(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def write_code(self, code):
        p = self.page
        p.locator(".cm-content").click()
        p.keyboard.press("Control+a")
        p.keyboard.insert_text(code)

    def run_code(self):
        p = self.page
        p.click("#lab-run")
        expect(p.locator("#lab-run")).to_be_visible(timeout=20000)
        expect(p.locator("iframe[sandbox]")).to_have_count(0)

    def test_reference_solutions(self):
        p = self.page
        for mode in ("java", "py", "ts", "js"):
            prefix = "/zh" if mode in ("py", "js") else ""
            p.goto(self.base + prefix + "/ai/lab/code/#net-change/" + mode)
            expect(p.locator("#lab-mode")).to_have_value(mode)
            ids = p.locator("#lab-task optgroup:nth-of-type(2) option").evaluate_all(
                "nodes=>nodes.map(n=>n.value)")
            self.assertEqual(len(ids), 316)
            sample = ids if os.getenv("LAB_ALL") else ids[:16] + [
                "runningmax", "release-crossings", "letters-palindrome", "islands-speed",
                "borders-variety", "depth-nearpairs", "walk-jumps", "roads-kthgap", "factors-palindrome"]
            for name in sample:
                with self.subTest(mode=mode, task=name):
                    p.select_option("#lab-task", name)
                    before = p.locator(".cm-content").inner_text()
                    p.click("#lab-solution summary")
                    expect(p.locator("#lab-reference")).to_contain_text("solve")
                    expect(p.locator("#lab-time")).to_contain_text("O(")
                    expect(p.locator("#lab-space")).to_contain_text("O(")
                    expect(p.locator("#lab-walk")).to_contain_text("solve(")
                    self.assertEqual(before, p.locator(".cm-content").inner_text())
                    self.write_code(p.locator("#lab-reference").text_content())
                    self.run_code()
                    self.assertEqual(p.get_attribute("#lab-state","data-status"), "pass",
                                     p.inner_text("#lab-output")[:300])
                    self.assertGreaterEqual(p.locator("#lab-rows tr[data-result=pass]").count(), 6)
                    expect(p.locator("#lab-rows tr[data-result=miss]")).to_have_count(0)
            expect(p.locator("#lab-progress")).to_contain_text(f"{len(sample)} / {len(ids)}")
            if sample == ids:
                expect(p.locator("#lab-next")).to_be_hidden()
            else:
                expect(p.locator("#lab-next")).to_be_visible()

    def test_bank_filter_navigation_and_progress(self):
        p = self.page
        p.goto(self.base + "/zh/ai/lab/algorithms/")
        for width in (320, 375, 820, 1200):
            p.set_viewport_size({"width":width,"height":820})
            self.assertTrue(p.evaluate("document.documentElement.scrollWidth<=innerWidth"), width)
        p.select_option("#bank-mode", "java")
        p.select_option("#bank-topic", "search")
        p.select_option("#bank-level", "3")
        expect(p.locator(".bank-list a:visible").first).to_be_visible()
        p.select_option("#bank-track", "applied")
        p.fill("#bank-find", "快递路费")
        expect(p.locator("[data-ex=roads-kthgap]")).to_be_visible()
        p.fill("#bank-find","不存在的题名")
        expect(p.locator("#bank-none")).to_be_visible()
        p.click("#bank-reset")
        expect(p.locator(".bank-list a")).to_have_count(20)
        p.fill("#bank-find", "316")
        expect(p.locator(".bank-list a")).to_have_count(1)
        expect(p.locator("a[data-ex=factors-palindrome]")).to_be_visible()
        p.fill("#bank-find","")
        p.click("#bank-next")
        expect(p.locator("#bank-page")).to_have_value("2")
        p.select_option("#bank-page","16")
        expect(p.locator(".bank-list a")).to_have_count(16)
        p.click("a[data-ex=factors-palindrome]")
        expect(p.locator("#lab-task")).to_have_value("factors-palindrome")
        p.click("#lab-practice")
        expect(p.locator("#lab-task")).to_have_value("palindrome")
        expect(p.locator("#lab-mode")).to_have_value("java")
        p.go_back()
        expect(p.locator("#lab-task")).to_have_value("factors-palindrome")
        p.click("#lab-bank")
        expect(p.locator("#bank-page")).to_have_value("16")
        p.click("#bank-reset")
        p.click("a[data-ex=net-change]")
        expect(p.locator("#lab-mode")).to_have_value("java")
        self.run_code()
        expect(p.locator("#lab-state")).to_have_attribute("data-status","miss")
        expect(p.locator("#lab-rows tr[data-result=miss]").first).to_contain_text("4,-1,3")
        p.select_option("#lab-mode","py")
        self.write_code("def solve(values):\n    return sum(values)")
        p.click("#lab-save")
        self.run_code()
        expect(p.locator("#lab-state")).to_have_attribute("data-status","pass")
        p.locator("a[data-language-switch]").first.click()
        expect(p.locator("#lab-mode")).to_have_value("py")
        expect(p.locator(".cm-content")).to_contain_text("sum(values)")
        p.click("#lab-bank")
        expect(p.locator("#bank-count")).to_have_text("1 / 316")
        p.check("#bank-todo")
        expect(p.locator("#bank-total")).to_have_text("315 problems")
        expect(p.locator("a[data-ex=net-change]")).to_have_count(0)
        p.on("dialog",lambda dialog:dialog.accept())
        p.click("#bank-clear")
        expect(p.locator("#bank-total")).to_have_text("316 problems")
        expect(p.locator("a[data-ex=net-change]")).to_be_visible()
        self.assertIn("sum(values)", p.evaluate("localStorage.getItem('sakura:code:v1:net-change:py')"))

    def test_input_errors_deadline_and_stop(self):
        p = self.page
        files, posts = [], []
        p.on("request", lambda r: files.append(r.url) if "/lab-assets/" in r.url else None)
        p.on("request", lambda r: posts.append(r.url) if r.method == "POST" else None)
        p.goto(self.base + "/zh/ai/lab/code/#scratch/py")
        self.write_code("from collections import Counter\nprint(Counter(input())['木'])")
        self.assertFalse(files)
        p.click("#lab-input-title")
        p.fill("#lab-input","木水木")
        self.run_code()
        expect(p.locator("#lab-output")).to_have_text("2")
        self.assertFalse(any("javac" in path for path in files))
        count = len(files)
        self.write_code("print(1/0)")
        self.run_code()
        expect(p.locator("#lab-output")).to_contain_text("ZeroDivisionError")
        self.assertEqual(len(files), count)
        self.write_code("while True: pass")
        self.run_code()
        expect(p.locator("#lab-state")).to_contain_text("已停止")
        p.select_option("#lab-mode","java")
        self.write_code("class Main { public static void main(String[] args) { System.out.println(args[1]); } }")
        p.click("#lab-input-title")
        p.fill("#lab-input","Hello 你好")
        self.run_code()
        expect(p.locator("#lab-output")).to_have_text("你好")
        self.write_code("public class Main { public static void main(String[] args){ int n = ; } }")
        self.run_code()
        expect(p.locator("#lab-output")).to_contain_text("illegal start")
        self.write_code("class Main { public static void main(String[] args) { while(true){} } }")
        self.run_code()
        expect(p.locator("#lab-state")).to_contain_text("已停止")
        p.click("#lab-run")
        p.click("#lab-stop")
        expect(p.locator("#lab-state")).to_contain_text("手动停止")
        expect(p.locator("iframe[sandbox]")).to_have_count(0)
        self.assertEqual(posts, [])

    def test_retry_one_runtime_file(self):
        p = self.page
        requests = []

        def once(route):
            requests.append(route.request.url.split("/")[-1])
            if requests[-1] == "sdk.bin" and requests.count("sdk.bin") == 1:
                route.fulfill(status=503, body="Temporary outage")
            else:
                route.continue_()

        p.route("**/lab-assets/**", once)
        p.goto(self.base + "/zh/ai/lab/code/#scratch/java")
        self.write_code('class Main {public static void main(String[] args){System.out.println(37);}}')
        self.run_code()
        expect(p.locator("#lab-output")).to_have_text("37")
        self.assertEqual(requests.count("sdk.bin"), 2)
        self.assertEqual(requests.count("javac.bin"), 1)
        self.assertEqual(requests.count("classes.bin"), 1)

    def test_runtime_failure_keeps_editor_and_js(self):
        p = self.page
        p.route("**/lab-assets/**",lambda r:r.abort())
        p.goto(self.base + "/ai/lab/code/#scratch/java")
        self.write_code("class Draft {}")
        self.run_code()
        expect(p.locator("#lab-state")).to_contain_text("Runtime files unavailable")
        p.select_option("#lab-mode","js")
        self.run_code()
        expect(p.locator("#lab-output")).to_have_text("[1,4,9]")
        p.select_option("#lab-mode","java")
        expect(p.locator(".cm-content")).to_contain_text("class Draft {}")
        self.assertIsNone(p.evaluate("localStorage.getItem('sakura:code:v1:scratch:java')"))
