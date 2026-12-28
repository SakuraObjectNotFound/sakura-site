"""End-to-end admin and code lab checks against static pages and a temporary SQLite database."""
import os
import re
import sys
import tempfile
import unittest
from pathlib import Path
from urllib.parse import urlsplit

from playwright.sync_api import expect
import reading_interface

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "backend" / "community"))
import server


class AdminAndLab(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def test_code_lab(self):
        page = self.page
        page.goto(self.base + "/zh/ai/lab/")
        page.locator(".lab-feature").click()
        page.set_default_timeout(9000)
        run = page.locator("#lab-run")
        editor = page.locator(".cm-content")

        def fill(code):
            editor.click()
            page.keyboard.press("Control+a")
            page.keyboard.insert_text(code)

        def execute():
            run.click()
            expect(run).to_be_visible(timeout=9000)

        for mode in ("js", "ts"):
            page.select_option("#lab-mode", mode)
            for name, before, after in [
                ("cosine", "[4, 3]", "[3, 4]"), ("topk", "a.score - b.score", "b.score - a.score"),
                ("softmax", " = 1;", " = 0.5;"), ("recall", "retrieved.length", "expected.size"),
                ("context-fit", "size - available", "size + example - available"),
                ("budget", " = 1;", " = 100;"),
                ("throughput", "(\n    tokens[0] / ms[0] + tokens[1] / ms[1]\n  ) / 2", "total(tokens) / total(ms)"),
                ("token-time", "n / 400;\n    const b = n / 1000;",
                 "n / 400 + output / 80;\n    const b = n / 1000 + output / 40;"),
                ("unique-hits", "hits.length", "new Set(hits).size"),
                ("reciprocal-rank", "? 0 : 1;", "? 0 : 1 / (i + 1);"),
                ("rank-fusion", "score +=", "if (rank > 0) score +="),
                ("threshold-cost", "> threshold", ">= threshold"),
                ("paired-pass", "||", "&&"),
                ("field-check", "row.owner == null", '!Object.hasOwn(row, "owner")'),
                ("receipt", 'console.log("INSPECT");',
                 'console.log(!r.result ? "CHECK" : r.result.isError ? "TOOL_ERROR" : "INSPECT");'),
                ("catalog", "=== false", "!== true"),
                ("retry", "(workflowRetries + clientRetries)", "(workflowRetries + 1) * (clientRetries + 1)")
            ]:
                page.select_option("#lab-task", name)
                source = editor.inner_text()
                self.assertIn(before, source)
                fill(source.replace(before, after))
                execute()
                self.assertEqual(page.inner_text("#lab-state").split(" · ")[0], "已达到目标输出",
                                 page.inner_text("#lab-output"))
        expect(page.locator("#lab-progress")).to_contain_text("17 / 17")
        # The last button returns to the completed path instead of cycling to a solved task.
        expect(page.locator("#lab-next")).to_contain_text("AI 专项已全部通过")
        page.click("#lab-next")
        expect(page.locator("#practice [data-count]")).to_contain_text("17 / 17")
        expect(page.locator("[data-practice-language]")).to_have_value("ts")
        expect(page.locator("#practice [data-continue]")).to_have_attribute(
            "href", self.base + "/zh/ai/lab/algorithms/?lang=ts")
        page.go_back()
        expect(page.locator("#lab-task")).to_have_value("retry")
        expect(page.locator("#lab-mode")).to_have_value("ts")
        page.select_option("#lab-task", "scratch")
        expect(page.locator("#lab-next")).to_be_hidden()
        fill("console.")
        page.locator("#lab-complete").click()
        expect(page.locator(".cm-tooltip-autocomplete")).to_contain_text("log")
        page.keyboard.press("Escape")
        fill("console.log(typeof document, typeof fetch, typeof localStorage)")
        execute()
        expect(page.locator("#lab-output")).to_have_text("undefined undefined undefined")
        fill("const n: number = 17; console.log(n)")
        page.click("#lab-save")
        page.reload()
        page.select_option("#lab-mode", "ts")
        expect(editor).to_contain_text("console.log(n)")
        fill("while(true){}")
        execute()
        expect(page.locator("#lab-state")).to_contain_text("已停止")
        fill("while(true){}")
        run.click()
        page.locator("#lab-stop").click()
        expect(page.locator("#lab-state")).to_contain_text("手动停止")
        fill("let x = ;")
        execute()
        expect(page.locator("#lab-output")).to_contain_text("SyntaxError")
        self.assertTrue(page.evaluate("document.documentElement.scrollWidth <= innerWidth"))

    def test_article_exercises_and_feedback(self):
        p = self.page
        for prefix in ("/zh", ""):
            for slug, task in [
                ("java-mcp-task-receipt", "receipt"), ("java-draft-token-ledger", "throughput"),
                ("search-index-refresh-redirect", "catalog"), ("java-retry-capacity", "retry")
            ]:
                p.goto(self.base + prefix + "/blog/" + slug + "/")
                expect(p.locator(".practice-card:visible")).to_have_attribute("href", prefix + "/ai/lab/code/#" + task)
                expect(p.locator(".post-practice")).to_have_attribute("href", prefix + "/ai/lab/code/#" + task)
        p.locator(".post-practice").click()
        expect(p.locator("#lab-task")).to_have_value("retry")
        expect(p.locator("#lab-article")).to_have_attribute("href", "/blog/java-retry-capacity/")
        editor = p.locator(".cm-content")
        editor.click()
        p.keyboard.press("Control+a")
        p.keyboard.insert_text('console.log(360); console.log(200)')
        p.keyboard.press("Control+Enter")
        state = p.locator("#lab-state")
        expect(state).to_contain_text("Line 2", timeout=9000)
        expect(state).to_contain_text("Received 200")
        expect(p.locator("#lab-state")).to_be_in_viewport()
        p.click("#lab-back")
        expect(editor).to_be_in_viewport()
        p.click("#lab-checks summary")
        expect(p.locator("#lab-check-list")).to_contain_text('solve(40, [[0, 0]])')
        editor.click()
        p.keyboard.press("Control+a")
        p.keyboard.insert_text('function solve(){ console.log(360); console.log(120) } solve()')
        p.keyboard.press("Control+Enter")
        expect(state).to_contain_text("Extra input 1 failed")
        expect(state).to_contain_text("Expected 40")
        expect(p.locator("#lab-progress")).to_contain_text("0 / 17")
        expect(p.locator("#lab-next")).to_be_hidden()
        p.click("#lab-solution summary")
        answer = p.locator("#lab-reference")
        expect(answer).to_contain_text("maxCalls")
        editor.click()
        p.keyboard.press("Control+a")
        p.keyboard.insert_text(answer.text_content())
        p.keyboard.press("Control+s")
        expect(p.locator("#lab-saved")).to_have_text("Saved locally")
        p.keyboard.press("Control+Enter")
        expect(p.locator("#lab-progress")).to_contain_text("1 / 17")
        expect(state).to_contain_text("3 cases passed")
        p.click("#lab-next")
        expect(p.locator("#lab-task")).to_have_value("cosine")
        expect(p.locator("#lab-article")).to_have_attribute("href", "/blog/java-embedding-ingest/")
        expect(p.locator("#lab-all")).to_have_attribute("href", "/learn/#practice")
        p.select_option("#lab-task", "retry")
        expect(editor).to_contain_text("maxCalls")
        for width in (320,360,390,820,1024,1440):
            p.set_viewport_size({"width":width, "height":800})
            self.assertTrue(p.evaluate("document.documentElement.scrollWidth<=innerWidth"), width)

    def test_ai_reference_preserves_draft_and_progress(self):
        p = self.page
        p.goto(self.base + "/zh/ai/lab/code/#unique-hits/ts")
        editor = p.locator(".cm-content")
        expect(p.locator("#lab-goal")).to_contain_text("证据")
        expect(p.locator("#lab-article")).to_have_attribute("href", "/zh/blog/evaluate-rag-retrieval-and-answers/")
        expect(p.locator("#lab-practice")).to_have_attribute("href", "#reciprocal-rank/ts")
        expect(p.locator("#lab-all")).to_have_attribute("href", "/zh/learn/#practice")
        editor.click()
        p.keyboard.press("Control+a")
        p.keyboard.insert_text("console.log('my draft')")
        p.click("#lab-save")
        p.click("#lab-solution summary")
        expect(p.locator("#lab-reference")).to_contain_text("new Set(hits)")
        p.click("#lab-demo")
        expect(p.locator("#lab-state")).to_have_attribute("data-status", "preview", timeout=9000)
        expect(p.locator("#lab-output")).to_have_text("0\n1\n2")
        expect(p.locator("#lab-progress")).to_contain_text("0 / 17")
        expect(editor).to_contain_text("my draft")
        editor.click()
        p.keyboard.press("Control+a")
        p.keyboard.insert_text('console.log(0); console.log(1); console.log(2)')
        p.click("#lab-run")
        expect(p.locator("#lab-state")).to_contain_text("solve")
        expect(p.locator("#lab-progress")).to_contain_text("0 / 17")
        editor.click()
        p.keyboard.press("Control+a")
        p.keyboard.insert_text(p.locator("#lab-reference").text_content())
        p.click("#lab-run")
        expect(p.locator("#lab-state")).to_have_attribute("data-status", "pass", timeout=9000)
        p.reload()
        expect(p.locator("#lab-progress")).to_contain_text("1 / 17")
        expect(editor).to_contain_text("new Set(hits)")
        expect(p.locator("#lab-saved")).to_contain_text("未保存")
        p.once("dialog", lambda dialog: dialog.accept())
        p.click("#lab-discard")
        expect(editor).to_contain_text("my draft")
        p.goto(self.base + "/ai/lab/code/#unique-hits/py")
        expect(p.locator("#lab-progress")).to_contain_text("1 / 17")
        expect(p.locator("#lab-practice")).to_have_attribute("href", "#reciprocal-rank/py")
        expect(p.locator("#lab-checks")).to_be_hidden()

    def test_mobile_workbench_and_unavailable_storage(self):
        p = self.page
        p.add_init_script("""Object.defineProperty(window,'localStorage',{get(){throw new Error('denied')}})""")
        p.goto(self.base + "/zh/ai/lab/code/#uptime/js")
        expect(p.locator("#lab-sample")).to_be_visible()
        expect(p.locator("#lab-sample-input")).to_have_text(p.locator("#lab-rows td").first.text_content())
        for name in ("code", "result", "problem", "code"):
            p.click('[data-jump="' + name + '"]')
            expect(p.locator('#lab-' + name)).to_be_in_viewport()
            expect(p.locator('#lab-task')).to_have_value('uptime')
        editor = p.locator(".cm-content")
        editor.click()
        p.keyboard.press("Control+a")
        p.keyboard.insert_text("function solve() { return -1; } //" + "x" * 1800)
        p.click("#lab-save")
        expect(p.locator("#lab-saved")).to_have_text("浏览器未允许保存。")
        p.click("#lab-run")
        expect(p.locator("#lab-state")).to_have_attribute("data-status", "miss", timeout=9000)
        expect(p.locator("#lab-rows tr[data-result=miss]").first).to_be_visible()
        for w in (320, 390, 1440):
            p.set_viewport_size({"width": w, "height": 840})
            self.assertTrue(p.evaluate("document.documentElement.scrollWidth<=innerWidth"), w)
            if w == 1440:
                self.assertLess(p.locator("#lab-problem").bounding_box()["x"], p.locator("#lab-code").bounding_box()["x"])
        p.click("#lab-back")
        expect(editor).to_be_in_viewport()

    def test_lab_data_saver_and_manual_upgrade(self):
        p = self.page
        p.add_init_script("Object.defineProperty(navigator, 'connection', {value:{saveData:true}})")
        requests = []
        p.on("request", lambda req: requests.append(req.url))
        p.goto(self.base + "/ai/lab/code/#scratch")
        expect(p.locator("#lab-basic")).to_be_visible()
        self.assertFalse(any("enhanced." in url or ".wasm" in url for url in requests))
        source = p.locator("#lab-source")
        source.fill('console.log("保留我的输入")')
        p.click("#lab-complete")
        expect(p.locator(".cm-content")).to_contain_text("保留我的输入")
        p.keyboard.press("Escape")
        p.keyboard.press("Control+Enter")
        expect(p.locator("#lab-output")).to_have_text("保留我的输入")
        self.assertTrue(any(".wasm" in url for url in requests))

    def test_lab_without_editor_bundle(self):
        p = self.page
        p.route("**/_astro/enhanced*.js", lambda route: route.abort())
        p.goto(self.base + "/zh/ai/lab/code/#catalog/ts")
        basic = p.locator("#lab-source")
        expect(p.locator("#lab-basic")).to_be_visible()
        expect(p.locator("#lab-mode")).to_have_value("ts")
        starter = basic.input_value()
        self.assertIn("row.record === false", starter)
        basic.fill('const p: string = "intro, guide"; console.log(p)')
        basic.press("Control+Enter")
        expect(p.locator("#lab-state")).to_contain_text("追加调用出错", timeout=9000)
        expect(p.locator("#lab-progress")).to_contain_text("0 / 17")
        repaired = starter.replace("row.record === false", "row.record !== true")
        basic.fill(repaired)
        basic.press("Control+s")
        basic.press("Control+Enter")
        expect(p.locator("#lab-state")).to_contain_text("已达到目标输出", timeout=9000)
        expect(p.locator("#lab-progress")).to_contain_text("1 / 17")
        p.locator("a[data-language-switch]").first.click()
        expect(p).to_have_url(self.base + "/ai/lab/code/#catalog/ts")
        expect(basic).to_have_value(repaired)
        basic.fill("console.log(42)")
        p.select_option("#lab-mode", "js")
        p.select_option("#lab-mode", "ts")
        expect(basic).to_have_value("console.log(42)")
        expect(p.locator("#lab-saved")).to_have_text("Unsaved edits")
        p.evaluate("() => { Storage.prototype.setItem = () => { throw new Error('disabled') } }")
        p.click("#lab-save")
        expect(p.locator("#lab-saved")).to_have_text("Storage unavailable.")
        basic.press("Control+Enter")
        expect(p.locator("#lab-output")).to_have_text("42")
        p.on("dialog", lambda dialog: dialog.accept())
        p.click("#lab-reset")
        expect(basic).to_have_value(re.compile("row.record === false"))
        self.assertIsNone(p.evaluate("localStorage.getItem('sakura:code:v1:catalog:ts')"))

    def test_staff(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.addCleanup(setattr, server, "DB", server.DB)
        server.DB = Path(tmp.name)/"unit.db"
        server.initialize()
        with server.database(write=True) as db:
            for i,(role,delegated) in enumerate([(2,0),(1,0),(0,0),(1,1)],1):
                db.execute("INSERT INTO users(name,moderator,delegated,password) VALUES(?,?,?,?)",
                           ("Member"+str(i),role,delegated,"dummy"))
        actor = 1
        service = object.__new__(server.Service)
        service.current_user = lambda db: db.execute("SELECT *, 9999999999 AS expires,1 AS created FROM users WHERE id=?",(actor,)).fetchone()
        def route(r):
            req = r.request
            url = urlsplit(req.url)
            path = url.path.removeprefix("/api/community")
            try:
                result = service.read(path, url.query) if req.method=="GET" else service.write(path,req.post_data_json)
                r.fulfill(status=result[0],json=result[1])
            except server.ApiError as e:
                r.fulfill(status=e.status,json={"error":e.code})
        p = self.page
        p.route("**/api/community/**",route)
        p.on("dialog",lambda dialog:dialog.accept())
        p.goto(self.base+"/zh/admin/")
        expect(p.locator("#staff-items li")).to_have_count(4)
        for width in (360,390,1082,1280):
            p.set_viewport_size({"width":width,"height":860})
            self.assertTrue(p.evaluate("document.documentElement.scrollWidth<=innerWidth"),width)
        if os.environ.get("LAB_PREVIEW"):
            p.screenshot(path=os.environ["LAB_PREVIEW"])
        row = p.locator("#staff-items li").filter(has_text="Member3")
        row.get_by_role("button",name="补发并绑定邀请码").click()
        expect(row).to_contain_text("撤销补发邀请")
        row.get_by_role("button",name="撤销补发邀请").click()
        expect(row).to_contain_text("补发并绑定邀请码")
        row.get_by_role("button",name="设为管理员").click()
        expect(row).to_contain_text("撤销权限")
        row.get_by_role("button",name="撤销权限").click()
        expect(row).to_contain_text("停用账号")
        row.get_by_role("button",name="停用账号").click()
        expect(row).to_contain_text("已停用")
        row.get_by_role("button",name="恢复账号").click()
        expect(row).to_contain_text("正常")
        p.locator('[data-view="invites"]').click()
        p.locator("#staff-create").click()
        expect(p.locator("#staff-issued")).to_have_value(re.compile(r"^[\w-]{43}$"))
        p.locator("#staff-items button").click()
        expect(p.locator("#staff-result")).to_be_hidden()
        expect(p.locator("#staff-items li")).to_have_count(0)
        p.locator('[data-view="log"]').click()
        expect(p.locator("#staff-items li")).to_have_count(8)
        actor = 4
        p.reload()
        expect(p.locator('[data-view="log"]')).to_be_hidden()
        expect(row).to_contain_text("停用账号")
        expect(row).not_to_contain_text("设为管理员")
        expect(row).not_to_contain_text("补发并绑定邀请码")
        actor = 2
        p.reload()
        expect(p.locator('[data-view="users"]')).to_be_hidden()
        expect(p.locator("#staff-create")).to_be_visible()
        actor = 3
        p.reload()
        expect(p.locator("#staff-tools")).to_be_hidden()
        expect(p.locator("[data-admin-link]")).to_be_hidden()
        expect(p.locator("#staff-locked")).to_be_visible()


if __name__ == "__main__":
    unittest.main()
