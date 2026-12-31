import tempfile
import unittest
from pathlib import Path
from urllib.parse import urlencode
from uuid import uuid4

import server


class ForumRecoveryTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.addCleanup(setattr, server, "DB", server.DB)
        server.DB = Path(temp.name) / "forum.sqlite3"
        server.initialize()
        with server.database(write=True) as db:
            db.executemany("INSERT INTO users(name,moderator) VALUES (?,?)",
                           [("Author", 0), ("Reader", 0), ("Other", 0), ("Owner", 2)])
        self.service = object.__new__(server.Service)
        self.member = 1
        self.service.current_user = lambda db: db.execute("SELECT * FROM users WHERE id=?", (self.member,)).fetchone()

    def write(self, route, **data):
        return self.service.write(route, {"submission": str(uuid4()), "member": self.member, **data})[1]

    def topics(self, **query):
        return self.service.read("/topics", urlencode(query))[1]

    def refused(self, code, call, *args, **kwargs):
        with self.assertRaises(server.ApiError) as caught:
            call(*args, **kwargs)
        self.assertEqual(caught.exception.code, code)

    def test_topic_receipt_cannot_silently_accept_changed_or_removed_content(self):
        attempt = dict(submission=str(uuid4()), body="  Some details.  ", title="Newest topic", board="technology")
        first = self.write("/topics", **attempt)
        for change in ({"body": "Replacement"}, {"title": "Other"}, {"board": "essays"}):
            self.refused("submission_changed", self.write, "/topics", **{**attempt, **change})
        self.assertEqual(self.write("/topics", **attempt), first)
        self.write("/entry/edit", id=first["id"], revision=0, title=attempt["title"], body="Edited later.")
        self.refused("submission_changed", self.write, "/topics", **attempt)
        self.write("/entry/delete", id=first["id"], revision=1)
        with server.database(write=True) as db:
            db.execute("DELETE FROM submissions")
        self.refused("submission_removed", self.write, "/topics", **attempt)
        self.assertEqual(self.topics()["items"], [])

    def test_public_search_body_uses_read_visibility_and_excludes_personal_queries(self):
        self.write("/topics", title="Mixed search", body="测 试 + ÀBC")
        self.member = None
        for term in ("测  试 + àbc", "absent"):
            query = dict(q=term, board="general")
            found = self.service.write("/topics/search", query)[1]
            self.assertEqual(found, self.topics(**query))
            self.assertEqual(len(found["items"]), int(term != "absent"))
        for data in ({"q": "term", "view": "mine"}, {"q": ["word"]}, {"q": " "},
                     {"member": "1", "q": "term"}, {"q": "x" * 101}):
            self.refused("invalid", self.service.write, "/topics/search", data)

    def test_reply_receipt_binds_thread_parent_and_revision(self):
        route = "/posts/blog:sample"
        parent = self.write(route, body="Original")["id"]
        self.member = 2
        attempt = dict(body="Answer", parent=parent, parent_revision=0, submission=str(uuid4()))
        reply = self.write(route, **attempt)
        self.refused("submission_changed", self.write, "/posts/reading:sample", **attempt)
        self.refused("submission_changed", self.write, "/topics", title="Other", **attempt)
        for change in ({"parent": None}, {"parent_revision": 1}, {"body": "Edited"}):
            self.refused("submission_changed", self.write, route, **{**attempt, **change})
        self.member = 1
        self.write("/entry/edit", id=parent, revision=0, body="Original changed")
        self.member = 2
        self.assertEqual(self.write(route, **attempt), reply)
        self.assertEqual(len(self.service.read(route, "")[1]["items"]), 2)

    def test_lost_edit_and_delete_receipts_preserve_later_actions_and_permissions(self):
        topic = self.write("/topics", title="Question", board="technology", body="Help")
        self.member = 2
        route = "/posts/" + topic["key"]
        reply = self.write(route, body="First")
        edit = dict(id=reply["id"], revision=0, body=" Updated ")
        result = self.write("/entry/edit", **edit)
        self.member = 1
        self.write("/entry/answer", id=reply["id"], revision=1, selected=True)
        self.refused("forbidden", self.write, "/entry/edit", **edit)
        self.member = 2
        self.assertEqual(result, self.write("/entry/edit", **edit))
        self.refused("stale", self.write, "/entry/edit", **{**edit, "body": "Different"})
        self.refused("stale", self.write, "/entry/delete", id=reply["id"], revision=0)
        page = self.service.read(route, "")[1]
        self.assertEqual(page["items"][0]["revision"], 1)
        self.assertEqual(page["topic"]["answer"], reply["id"])
        self.member = 4
        deletion = dict(id=reply["id"], revision=1)
        removed = self.write("/entry/delete", **deletion)
        self.assertEqual(self.write("/entry/delete", **deletion), removed)
        with server.database() as db:
            self.assertEqual(db.execute("SELECT count(*) FROM staff_log WHERE action='delete'").fetchone()[0], 1)
        self.member = 3
        self.refused("missing", self.write, "/entry/delete", **deletion)
        self.refused("missing", self.write, "/entry/edit", **edit)

    def test_replayed_topic_edit_checks_title_and_only_the_next_revision(self):
        topic = self.write("/topics", title="Question", body="Before")
        edit = dict(id=topic["id"], revision=0, title="New title", body="After")
        self.write("/entry/edit", **edit)
        self.refused("stale", self.write, "/entry/edit", **{**edit, "title": "Different"})
        self.write("/entry/edit", **{**edit, "revision": 1, "body": "Middle"})
        self.write("/entry/edit", **{**edit, "revision": 2})
        self.refused("stale", self.write, "/entry/edit", **edit)

    def test_replies_follow_only_the_signed_in_account_and_live_content(self):
        article = "/posts/blog:sample"
        parent = self.write(article, body="My comment")["id"]
        topic = self.write("/topics", title="My topic", board="essays", body="Question")
        route = "/posts/" + topic["key"]
        self.write(route, body="Self reply")
        self.member = 2
        self.write(article, body="Unrelated")
        direct = self.write(article, parent=parent, body="Direct reply")["id"]
        general = self.write(route, body="About the topic")["id"]
        self.member = 3
        self.write(article, parent=direct, body="Not addressed to author")
        both = self.write(route, parent=topic["id"], body="Direct reply in topic")["id"]
        self.member = 1
        result = self.topics(view="mine", member=2)
        self.assertEqual(result["member"], 1)
        self.assertEqual([(r["id"], r["direct"]) for r in result["items"]], [(both, 1), (general, 0), (direct, 1)])
        self.assertEqual(result["items"][0]["title"], "My topic")
        self.assertEqual(result["items"][-1], dict(id=direct, key="blog:sample", created=result["items"][-1]["created"],
                                                  name="Reader", direct=1, title=None, board=None, excerpt="Direct reply"))
        self.write("/entry/delete", id=topic["id"], revision=0)
        self.assertEqual([r["id"] for r in self.topics(view="mine")["items"]], [direct])
        self.write("/entry/delete", id=parent, revision=0)
        self.assertFalse(self.topics(view="mine")["items"])
        self.member = None
        self.refused("login", self.topics, view="mine", member=1)

    def test_latest_twenty_replies_deduplicate_before_limit_and_ignore_removals(self):
        topic = self.write("/topics", title="Question", body="Help")
        with server.database(write=True) as db:
            ids = [server.insert_post(db, topic["key"], 2, str(n), parent=topic["id"]) for n in range(24)]
        self.member = 2
        self.write("/entry/delete", id=ids[-1], revision=0)
        self.member = 1
        self.assertEqual([r["id"] for r in self.topics(view="mine")["items"]], ids[-2:-22:-1])

    def test_normalized_search_and_excerpt_across_topics_and_article_replies(self):
        first = self.write("/topics", title="Ｍｏｂｉｌｅ　ÉTÉ", body="Résumé\n\t  复习")
        route = "/posts/" + first["key"]
        self.assertEqual(self.topics(q="mobile  e\u0301te\u0301")["items"][0]["id"], first["id"])
        self.assertEqual(self.topics(q="ＲÉSUMÉ 复习")["items"][0]["id"], first["id"])
        body = "ﬃ" * 160 + "   ＪＡＶＡ" + " " * 200 + "Übersicht" + "… " * 200
        answer = self.write(route, body=body)["id"]
        comment = self.write("/posts/reading:sample", body=body)["id"]
        query = "  java  ÜBERSICHT "
        self.assertFalse(self.topics(q=query, scope="topics")["items"])
        hit = self.topics(q=query)["items"][0]["match"]
        self.assertEqual(hit["id"], answer)
        self.assertIn("ＪＡＶＡ Übersicht", hit["excerpt"])
        match = self.topics(q=query, threads="reading:sample")["matches"]["reading:sample"]
        self.assertEqual(match, {"id": comment, "excerpt": hit["excerpt"]})
        self.write("/entry/delete", id=answer, revision=0)
        self.assertFalse(self.topics(q=query)["items"])
