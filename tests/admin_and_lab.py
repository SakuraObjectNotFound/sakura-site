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
                ("budget", " = 1;", " = 100;")
            ]:
                page.select_option("#lab-task", name)
                source = editor.inner_text()
                self.assertIn(before, source)
                fill(source.replace(before, after))
                execute()
                self.assertEqual(page.inner_text("#lab-state").split(" · ")[0], "已达到目标输出",
                                 page.inner_text("#lab-output"))
        page.select_option("#lab-task", "scratch")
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
