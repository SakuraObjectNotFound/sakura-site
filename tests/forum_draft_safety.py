"""Exercise competing editors against two editions of the same built discussion."""
from functools import partial
from http.server import ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread
import unittest

from playwright.sync_api import expect, sync_playwright
from site_navigation import NavigationFiles


class ForumDraftSafety(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        dist = Path(__file__).resolve().parents[1] / "dist"
        server = ThreadingHTTPServer(("127.0.0.1", 0), partial(NavigationFiles, directory=dist))
        Thread(target=server.serve_forever, daemon=True).start()
        cls.addClassCleanup(server.server_close)
        cls.addClassCleanup(server.shutdown)
        cls.base = f"http://127.0.0.1:{server.server_port}"
        pw = sync_playwright().start()
        cls.addClassCleanup(pw.stop)
        cls.browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
        cls.addClassCleanup(cls.browser.close)

    def setUp(self):
        context = self.browser.new_context(viewport={"width": 360, "height": 740}, reduced_motion="reduce")
        self.addCleanup(context.close)
        context.route("**/api/community/**", lambda route: route.fulfill(json=(
            {"member": 7, "name": "Reader"} if route.request.url.endswith("/session")
            else {"items": [], "before": None}
        )))
        path = "/forum/?board=essays&discuss=20-fathers-back#community"
        self.first = context.new_page()
        self.first.goto(self.base + "/zh" + path)
        expect(self.first.locator("[data-community-compose] [type=submit]")).to_be_enabled()
        self.draft = self.first.locator("[data-community-compose] textarea")
        self.note = self.first.locator("[data-community-draft-status]")
        self.draft.fill("第一份草稿")
        self.other = context.new_page()
        self.other.goto(self.base + path)
        self.other_draft = self.other.locator("[data-community-compose] textarea")
        expect(self.other_draft).to_have_value("第一份草稿")

    def test_changed_draft_warns_before_leaving_and_can_be_kept(self):
        submission = self.first.evaluate("""() => JSON.parse(localStorage.getItem(
            Object.keys(localStorage).find(k=>k.startsWith('community-draft:')))).submission""")
        self.other_draft.fill("Second version")
        expect(self.first.locator("[data-community-versions]")).to_contain_text("Second version")
        expect(self.note).to_contain_text("其他标签页")
        expect(self.draft).to_have_value("第一份草稿")
        dialogs = []

        def decline(dialog):
            dialogs.append(dialog.message)
            dialog.dismiss()

        self.first.once("dialog", decline)
        self.first.locator("a[data-language-switch]:visible").first.click()
        self.assertEqual(len(dialogs), 1)
        self.assertIn("未保存", dialogs[0])
        self.first.get_by_role("button", name="保留本页版本").click()
        expect(self.note).to_contain_text("已保存在此浏览器")
        self.first.locator("a[data-language-switch]:visible").first.click()
        expect(self.draft).to_have_value("第一份草稿")
        self.assertEqual(self.first.evaluate("""() => Object.keys(localStorage)
            .filter(k=>k.startsWith('community-draft:')).map(k=>JSON.parse(localStorage.getItem(k)))
            .find(item=>item.body==='第一份草稿').submission"""), submission)
        self.other.reload()
        expect(self.other_draft).to_have_value("Second version")

    def test_storage_preferences_never_resave_a_cleared_draft_automatically(self):
        self.other.evaluate("localStorage.setItem('community-drafts-disabled', '1')")
        expect(self.note).to_contain_text("保存已关闭")
        self.draft.fill("Private version")
        self.other.evaluate("""() => {
            for (const key of Object.keys(localStorage))
                if (key.startsWith('community-draft:')) localStorage.removeItem(key);
            localStorage.setItem('community-drafts-disabled', '0');
        }""")
        expect(self.note).to_contain_text("已清除")
        expect(self.draft).to_have_value("Private version")
        self.assertFalse(self.first.evaluate("Object.keys(localStorage).some(k=>k.startsWith('community-draft:'))"))
        self.first.get_by_role("button", name="保留本页版本").click()
        self.first.reload()
        expect(self.draft).to_have_value("Private version")
