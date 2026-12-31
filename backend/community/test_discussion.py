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

    def test_receipts_survive_refresh_and_bind_the_author(self):
        token = str(uuid4())
        data = dict(title="ETag 缓存", board="technology", body="测试正文", submission=token)
        first = self.post("/topics", **data)[1]
        self.assertEqual(first["board"], "technology")
        with server.database(write=True) as db:
            db.execute("DELETE FROM submissions")
        self.assertEqual(first, self.post("/topics", **data)[1])
        self.assertEqual(len(self.read("/topics")["items"]), 1)
        self.member = 2
        self.refused("login", self.post, "/topics", member=1, **data)
        self.assertNotEqual(first["key"], self.post("/topics", **data)[1]["key"])

    def test_activity_search_and_accepted_answer(self):
        root = self.post("/topics", title="ETag 缓存", board="technology", body="命中？")[1]
        route = "/posts/" + root["key"]
        other = self.post("/topics", title="另一个话题", body="阅读")[1]
        self.member = 2
        reply = self.post(route, body="先带上标记。")[1]
        self.assertEqual(self.read("/topics", "view=waiting")["items"][0]["id"], other["id"])
        first = self.read("/topics", "view=active")["items"][0]
        self.assertEqual((first["id"], first["replies"]), (root["id"], 1))
        self.assertEqual(self.read("/topics", "q=etag&board=technology")["items"], [first])
        self.assertEqual(self.read("/topics", "q=etag&board=essays")["items"], [])
        self.assertEqual(self.read("/topics", "q=%25")["items"], [])
        mark = dict(id=reply["id"], revision=0, selected=True)
        self.refused("forbidden", self.post, "/entry/answer", **mark)
        self.member = 1
        self.post("/entry/answer", **mark)
        self.assertEqual(self.read("/topics", "view=solved")["items"][0]["answer"], reply["id"])
        self.post("/entry/answer", **dict(mark, selected=False))
        self.assertIsNone(self.read(route)["topic"]["answer"])
        self.post("/entry/answer", **mark)
        self.member = 2
        self.post("/entry/edit", id=reply["id"], revision=0, body="修改后的意见")
        self.assertEqual(self.read("/topics", "view=solved")["items"], [])
        self.member = 1
        self.post("/entry/delete", id=root["id"], revision=0)
        self.assertFalse(self.read("/topics", "q=etag")["items"])
        self.assertTrue(self.read(route, "after=0")["closed"])

    def test_parent_change_requires_a_new_confirmation_and_preserves_retry(self):
        route = "/posts/blog:discussion"
        parent = self.post(route, body="Yes")[1]["id"]
        self.post("/entry/edit", id=parent, revision=0, body="No")
        attempt = dict(parent=parent, body="I agree", submission=str(uuid4()), parent_revision=0)
        self.refused("parent_changed", self.post, route, **attempt)
        self.assertEqual(len(self.read(route)["items"]), 1)
        attempt["parent_revision"] = 1
        reply = self.post(route, **attempt)[1]
        self.assertFalse(self.read(route)["items"][0]["parent_changed"])
        self.post("/entry/edit", id=parent, revision=1, body="Changed again")
        self.assertTrue(self.read(route)["items"][0]["parent_changed"])
        self.assertTrue(self.read(route)["items"][1]["edited"])
        self.assertEqual(self.post(route, **attempt)[1]["id"], reply["id"])
        self.post("/entry/delete", id=parent, revision=2)
        self.assertFalse(self.read(route)["items"][0].get("excerpt"))

    def test_reply_search_and_author_activity_are_public_only(self):
        root = self.post("/topics", title="Question", body="Need help")[1]
        route = "/posts/" + root["key"]
        answer = self.post(route, body="Try the Zebra indicator")[1]["id"]
        self.assertFalse(self.read("/topics", "q=zebra&scope=topics")["items"])
        hit = self.read("/topics", "q=zebra")["items"][0]["match"]
        self.assertEqual(answer, hit["id"])
        self.assertIn("Zebra", hit["excerpt"])
        self.post("/entry/delete", id=answer, revision=0)
        self.assertFalse(self.read("/topics", "q=zebra")["items"])
        self.member = 4
        self.post("/posts/blog:demo", body="First by owner")
        self.member = 1
        note = self.post("/posts/blog:demo", body="My Zebra")[1]["id"]
        self.post("/posts/blog:demo", body="Follow up")
        stats = self.read("/topics", "threads=blog:demo&q=zebra")
        self.assertEqual(stats["matches"]["blog:demo"]["id"], note)
        counts = stats["counts"]["blog:demo"]
        self.assertEqual((counts["replies"], counts["readers"], counts["repeat_writers"]), (3, 1, 1))
        with server.database(write=True) as db:
            db.execute("UPDATE posts SET created=created-86400 WHERE id=?", (note,))
        self.assertEqual(self.read("/topics", "threads=blog:demo")["counts"]["blog:demo"]["returning_readers"], 1)
        self.post("/entry/delete", id=note, revision=0)
        self.assertFalse(self.read("/topics", "threads=blog:demo&q=zebra")["matches"])

    def test_closed_topic_and_conflicting_answer(self):
        root = self.post("/topics", title="Question", board="technology", body="Need help")[1]
        route = "/posts/" + root["key"]
        self.member = 2
        a = self.post(route, body="A")[1]["id"]
        b = self.post(route, body="B")[1]["id"]
        self.member = 1
        select = dict(selected=True, expected=None, revision=0)
        self.post("/entry/answer", id=a, **select)
        self.refused("answer_changed", self.post, "/entry/answer", id=b, **select)
        self.assertEqual(self.read(route)["topic"]["answer_preview"]["post"], a)
        self.post("/entry/answer", id=b, **dict(select, expected=a))
        self.refused("answer_changed", self.post, "/entry/answer", id=a, **dict(select, selected=False, expected=a))
        self.post("/entry/delete", id=root["id"], revision=0)
        self.member = 2
        self.refused("closed", self.post, "/entry/edit", id=a, revision=0, body="Altered")
        self.post("/entry/delete", id=a, revision=0)
        self.assertEqual(self.read(route)["items"][0]["body"], "B")

    def test_old_reply_focus_privacy_and_updates(self):
        route = "/posts/blog:week"
        parent = self.post(route, body="仅为本次测试的引文")[1]["id"]
        self.member = 2
        self.post(route, parent=parent, body="回复")
        self.post("/entry/report", id=parent, revision=0, reason="other")
        self.assertTrue(self.read(route)["items"][1]["reported"])
        self.member = 1
        with server.database(write=True) as db:
            for i in range(26):
                server.insert_post(db, "blog:week", 1, str(i))
        self.assertEqual(self.read(route, f"after={parent}")["new"], 27)
        batch = self.read(route, f"after={parent}&batch=1")
        self.assertTrue(batch["more"])
        tail = self.read(route, 'after=' + str(batch["items"][-1]["id"]) + '&batch=1')
        self.assertFalse(tail["more"])
        ids = [i["id"] for i in batch["items"] + tail["items"]]
        self.assertEqual(ids, list(range(parent+1, parent+28)))
        self.assertEqual(self.read(route, f"focus={parent}")["latest"], ids[-1])
        self.assertEqual(self.read("/topics", "threads=blog:week")["counts"]["blog:week"]["replies"], 28)
        older = self.read(route, f"focus={parent+1}")
        self.assertEqual(older["focus"]["parent"], parent)
        self.assertGreater(older["items"][0]["id"], parent+1)
        self.assertFalse(next(r for r in older["items"] if r["id"] == parent)["reported"])
        self.assertIsNone(self.read("/posts/blog:other", f"focus={parent}")["focus"])
        self.post("/entry/delete", id=parent, revision=0)
        older = self.read(route, f"focus={parent+1}&single=1")["focus"]
        self.assertTrue(older["parent_removed"])
        for field in ("excerpt", "reply_to", "parent"):
            self.assertIsNone(older[field])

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
