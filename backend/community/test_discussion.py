import tempfile
import unittest
from pathlib import Path
from uuid import uuid4

import server


class DiscussionTest(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        previous = server.DB
        self.addCleanup(setattr, server, "DB", previous)
        server.DB = Path(self.temp.name) / "test.db"
        server.initialize()
        with server.database(write=True) as db:
            for member, role in [("author", 0), ("reader", 0), ("helper", 1), ("owner", 2)]:
                db.execute("INSERT INTO users(name,moderator) VALUES (?,?)", (member, role))
        self.service = object.__new__(server.Service)
        self.member = 1
        self.service.current_user = lambda db: db.execute("SELECT * FROM users WHERE id=?", (self.member,)).fetchone()

    def post(self, route, **data):
        return self.service.write(route, {"submission": str(uuid4()), **data})

    def read(self, route, query=""):
        return self.service.read(route, query)[1]

    def refused(self, code, call, *args, **kwargs):
        with self.assertRaises(server.ApiError) as caught:
            call(*args, **kwargs)
        self.assertEqual(caught.exception.code, code)

    def test_moderation_filters_before_paging_and_groups_across_revisions(self):
        self.member = 4
        with server.database(write=True) as db:
            for i in range(1, 182):
                db.execute("INSERT INTO posts (id,thread,author,body,created,approved,revision) "
                           "VALUES (?, 'blog:test', 1, 'public', ?, ?, 2)", (i, i, -2 if i % 7 == 0 else 1))
                if i % 3 == 0:
                    db.executemany("INSERT INTO reports (post,reporter,revision,reason,created) "
                                   "VALUES (?, ?, ?, ?, 1)",
                                   [(i, 2, 0, "privacy"), (i, 3, 1, "rights"), (i, 2, 2, "privacy")])
        for flagged in (0, 1):
            actual = []
            query = f"reports={flagged}"
            while True:
                result = self.read("/moderation", query)
                for row in result["items"]:
                    i = row["id"]
                    actual.append(i)
                    flags = row["reasons"], row["first_revision"], row["through"]
                    self.assertEqual(flags, ("privacy,rights", 0, i) if i % 3 == 0 else (None, None, None))
                    self.assertEqual(row["revision"], 2)
                    self.assertNotIn("reporter", row)
                if result["before"] is None:
                    break
                self.assertEqual(len(result["items"]), server.LIMIT)
                self.assertEqual(result["before"], actual[-1])
                query = f"reports={flagged}&before={result['before']}"
            self.assertEqual(actual, [i for i in range(181, 0, -1) if i % 7 and (not flagged or i % 3 == 0)])

    def test_report_privacy_and_concurrent_resolution(self):
        route = "/posts/blog:test"
        self.post(route, body="Check the source")
        entry, = self.read(route)["items"]
        ref = {"id": entry["id"], "revision": 0}
        self.refused("invalid", self.post, "/entry/report", **ref, reason="other")
        self.member = 2
        self.refused("invalid", self.post, "/entry/report", **ref, reason="free text")
        for _ in range(2):
            self.post("/entry/report", **ref, reason="rights")
        self.refused("forbidden", self.read, "/moderation", "reports=1")
        self.refused("forbidden", self.post, "/entry/resolve", **ref, through=2)
        public, = self.read(route)["items"]
        self.assertNotIn("reasons", public)
        self.member = 4
        report, = self.read("/moderation", "reports=1")["items"]
        self.assertEqual(report["reasons"], "rights")
        self.assertNotIn("reporter", report)
        with server.database() as db:
            self.assertEqual(db.execute("SELECT COUNT(*) FROM reports").fetchone()[0], 1)
        self.member = 3
        self.post("/entry/report", **ref, reason="privacy")
        self.member = 4
        self.post("/entry/resolve", **ref, through=report["through"])
        report, = self.read("/moderation", "reports=1")["items"]
        self.assertEqual(report["reasons"], "privacy")
        self.member = 1
        self.post("/entry/edit", **ref, body="Updated source")
        self.member = 4
        self.refused("stale", self.post, "/entry/resolve", **ref, through=report["through"])
        self.assertEqual(self.read("/moderation", "reports=1")["items"][0]["first_revision"], 0)
        self.post("/entry/delete", id=ref["id"], revision=1)
        self.assertEqual(self.read("/moderation", "reports=1")["items"], [])

    def test_ownership_filter_and_replies(self):
        self.refused("content_insult", self.post, "/topics", title="你是废物", body="一段正文")
        submission = str(uuid4())
        self.assertEqual(self.post("/topics", submission=submission, title="版权与暴力语言研究", body="如何讨论反盗版教育？")[0], 201)
        self.assertEqual(self.post("/topics", submission=submission, title="same", body="retry")[0], 200)
        topic, = self.read("/topics")["items"]
        route = "/posts/" + topic["key"]
        root = self.read(route)["topic"]
        self.assertEqual(root["revision"], 0)
        edit = {"id": root["id"], "revision": 0}
        for member in (2, 3):
            self.member = member
            self.refused("forbidden", self.post, "/entry/delete", **edit)
            self.refused("forbidden", self.post, "/entry/edit", **edit, title="Revised", body="Hello")
            self.refused("forbidden", self.read, "/moderation")
        self.member = 2
        self.post(route, body="A second opinion.")
        self.member = 4
        self.refused("content_threat", self.post, "/entry/edit", **edit, title="I will kill you", body="Hello")
        self.post("/entry/edit", **edit, title="A new question", body="An updated explanation.")
        self.refused("stale", self.post, "/entry/delete", **edit)
        self.member = 1
        self.post("/entry/delete", id=root["id"], revision=1)
        page = self.read(route)
        self.assertEqual(page["topic"]["deleted"], 1)
        self.assertNotIn("name", page["topic"])
        self.assertEqual(page["topic"]["body"], "")
        self.assertEqual(len(page["items"]), 1)
        self.refused("closed", self.post, route, body="Late reply")
        self.member = 2
        self.post("/entry/delete", id=page["items"][0]["id"], revision=0)
        self.assertEqual(self.read("/topics")["items"], [])
        self.refused("missing", self.read, route)

    def test_article_comments_and_site_management(self):
        for key in ("blog:first", "reading:second"):
            route = "/posts/" + key
            self.post(route, body="The original comment.")
            first = self.read(route)["items"][0]
            self.post(route, body="A reply.", parent=first["id"])
            self.refused("content_explicit", self.post, route, body="分享成人视频资源")
            self.refused("content_piracy", self.post, "/entry/edit", id=first["id"], revision=0, body="分享盗版资源")
            self.post("/entry/edit", id=first["id"], revision=0, body="Updated comment.")
            self.post("/entry/delete", id=first["id"], revision=1)
            reply, = self.read(route)["items"]
            self.assertIsNone(reply["reply_to"])
        self.member = 4
        items = self.read("/moderation")["items"]
        self.assertEqual({i["thread"] for i in items}, {"blog:first", "reading:second"})
        for i in items:
            self.post("/entry/delete", id=i["id"], revision=i["revision"])
        self.assertEqual(self.read("/moderation")["items"], [])

    def test_migration_preserves_hidden_content(self):
        with server.database(write=True) as db:
            db.executemany("INSERT INTO posts(thread,author,body,created,approved) VALUES ('blog:first',1,?,1,?)",
                           [("A question", 0), ("你是废物", 0), ("Previously hidden", -1)])
        server.initialize()
        server.initialize()
        self.assertEqual([x["body"] for x in self.read("/posts/blog:first")["items"]], ["A question"])
