import tempfile
import time
import unittest
from pathlib import Path
from uuid import uuid4
from unittest.mock import patch

import server


class AdminTest(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        original = server.DB
        self.addCleanup(setattr, server, "DB", original)
        server.DB = Path(tmp.name) / "unit.db"
        server.initialize()
        with server.database(write=True) as db:
            for name, role in (("reader", 0), ("helper", 1), ("owner", 2), ("another", 0)):
                db.execute("INSERT INTO users(name,username,moderator,password,email) VALUES (?,?,?,?,?)",
                           (name, name, role, "test-only", name+"@example.org"))
        self.service = object.__new__(server.Service)
        self.service.session_token = lambda: server.digest("test-session-"+str(self.member))
        self.as_user(3)

    def test_private_binding_diagnostics_are_authenticated_and_never_echoed(self):
        from types import SimpleNamespace
        svc = self.service
        svc.server = SimpleNamespace(proxy_key="test-secret")
        svc.path, svc.command = "/health", "GET"
        svc.headers = {"X-Sakura-Bindings":"111"}
        with patch("builtins.print") as write:
            with self.assertRaises(server.ApiError):
                svc.route()
            svc.headers["X-Community-Key"] = "test-secret"
            svc.headers["X-Sakura-Bindings"] = "ignored"
            self.assertEqual(svc.route()[1], {"ok":True})
            write.assert_not_called()
            svc.headers["X-Sakura-Bindings"] = "110"
            self.assertEqual(svc.route()[1], {"ok":True})
            svc.route()
            write.assert_called_once()
            self.assertEqual(write.call_args.args[0], "Sakura bindings cf=1 zai=1 zhipu=0")

            svc.headers["X-Sakura-Bindings"] = "1101"
            self.assertEqual(svc.route()[1], {"ok":True})
            self.assertEqual(write.call_args.args[0], "Sakura bindings cf=1 zai=1 zhipu=0 silicon=1")

    def as_user(self, member):
        self.member = member
        with server.database(write=True) as db:
            now = int(time.time())
            db.execute("INSERT OR REPLACE INTO sessions(token,user_id,expires,created) VALUES (?,?,?,?)",
                       (self.service.session_token(), member, now+600, now))

    def read(self, path, query=""):
        return self.service.read(path, query)[1]

    def post(self, path, **data):
        return self.service.write(path, data)[1]

    def access(self, member, action, version=0):
        return self.post("/admin/access", id=member, action=action, version=version)

    def rejected(self, code, fn, *args, **kwargs):
        with self.assertRaises(server.ApiError) as error:
            fn(*args, **kwargs)
        self.assertEqual(code, error.exception.code)

    def test_bound_invite_is_consumed_and_revocable_only_by_owner(self):
        self.as_user(1)
        query = {"question": "RAG", "lang": "zh"}
        self.rejected("forbidden", self.service.assistant_payload, None)
        self.rejected("forbidden", self.service.assistant_payload, dict(query, invited=1, moderator=2))
        self.as_user(3)
        self.assertIsNone(self.service.assistant_payload(None))
        self.access(1, "bind_invite")
        self.rejected("stale", self.access, 1, "bind_invite", 0)
        self.rejected("stale", self.access, 1, "bind_invite", 1)
        self.assertFalse(self.read("/admin/invites")["items"])
        with server.database() as db:
            token = db.execute("SELECT bound_invite_hash FROM users WHERE id=1").fetchone()[0]
            self.assertRegex(token, "^[0-9a-f]{64}$")
            self.assertIsNone(db.execute("SELECT 1 FROM registration_invites WHERE token=?", (token,)).fetchone())
        row, = self.read("/admin/users", "q=reader")["items"]
        self.assertEqual((row["invited"], row["bound_invite"], row["moderator"]), (1, 1, 0))
        self.assertNotIn(token, str(row))
        self.member = 1
        self.assertNotIn(token, str(self.read("/session")))
        self.assertEqual(self.service.assistant_payload(query)["question"], "RAG")
        self.rejected("forbidden", self.service.assistant_payload, {"mode": "review", "lang": "zh"})
        self.member = 3
        self.access(1, "unbind_invite", 1)
        self.member = 1
        self.rejected("forbidden", self.service.assistant_payload, query)
        self.member = 3
        self.access(2, "grant")
        self.as_user(2)
        self.assertEqual(self.service.assistant_payload(query)["question"], "RAG")
        self.rejected("forbidden", self.access, 1, "bind_invite", 2)
        self.member = 3
        self.access(2, "remove", 1)
        self.member = 2
        self.rejected("forbidden", self.service.assistant_payload, query)
        self.member = 3
        self.access(4, "suspend")
        self.rejected("forbidden", self.access, 4, "bind_invite", 1)
        with server.database(write=True) as db:
            db.execute("UPDATE users SET invited=1 WHERE id=1")
        self.rejected("stale", self.access, 1, "unbind_invite", 2)

    def test_review_uses_current_published_revision_and_no_credentials(self):
        self.as_user(1)
        path = "/posts/blog:example"
        self.post(path, body="Comment about Java", submission=str(uuid4()))
        item, = self.read(path)["items"]
        request = {"id": item["id"], "revision": 0, "mode": "reply", "lang": "en", "comment": "forged"}
        self.rejected("forbidden", self.service.assistant_payload, request)
        self.as_user(3)
        payload = self.service.assistant_payload(request)
        self.assertEqual(set(payload), {"mode", "lang", "comment", "visitor"})
        self.assertEqual(payload["comment"], "Comment about Java")
        self.rejected("invalid", self.service.assistant_payload, dict(request, mode="delete"))
        self.rejected("stale", self.service.assistant_payload, dict(request, revision=1))
        self.access(2, "grant")
        self.as_user(2)
        self.assertEqual(self.service.assistant_payload(dict(request, mode="review"))["mode"], "review")
        self.assertEqual(self.read(path)["items"], [item])
        self.post("/entry/delete", id=item["id"], revision=0)
        self.rejected("missing", self.service.assistant_payload, request)

    def test_private_search_checks_account_and_sends_only_question(self):
        self.service.command = "POST"
        data = {"lang":"en", "question":"Explain a sunset", "model":"forged", "role":"review"}
        with patch.object(self.service, "read_json", return_value=data), patch.object(server, "HTTPConnection") as connect:
            self.as_user(1)
            self.rejected("forbidden", self.service.assistant, True)
            connect.assert_not_called()
            self.as_user(3)
            response = connect.return_value.getresponse.return_value
            response.status = 200
            response.read.return_value = b'{"available":true,"sources":[]}'
            self.assertEqual(self.service.assistant(context=True)[1]["sources"], [])
            method, path, body, _ = connect.return_value.request.call_args.args
            self.assertEqual((method, path), ("POST", "/context"))
            self.assertNotIn(b"forged", body)
            self.assertNotIn(b"review", body)
            self.service.command = "GET"
            self.rejected("method", self.service.assistant, True)

    def test_gateway_exhaustion_reports_busy_without_calling_search(self):
        svc = self.service
        with patch.object(svc, "read_json", return_value={"lang":"en", "question":"What is Java?"}), \
                patch.object(server, "acquire", return_value=False) as reserve, \
                patch.object(server, "HTTPConnection") as connect:
            for svc.command, wait in (("POST", .6), ("GET", .02)):
                self.assertEqual(svc.assistant()[1], {"available":True, "busy":True})
                reserve.assert_called_with(server.ASSISTANT_WORKERS, timeout=wait)
            self.as_user(1)
            self.rejected("forbidden", svc.assistant)
            self.assertEqual(reserve.call_count, 2)
            connect.assert_not_called()

    def test_gateway_debits_wait_and_rechecks_session_before_and_after(self):
        svc = self.service
        svc.command = "POST"
        svc.read_json = lambda: {"lang":"en", "question":"What is Java?"}
        original = {"question":"What is Java?", "visitor":"original"}
        changed = dict(original, visitor="another")
        with patch.object(server, "ASSISTANT_WORKERS", server.BoundedSemaphore(1)) as slots, \
                patch.object(server.time, "monotonic") as clock, \
                patch.object(server, "HTTPConnection") as connect, \
                patch.object(svc, "assistant_payload") as payload:
            clock.side_effect = [1, 1.4]
            payload.side_effect = [original, changed]
            self.rejected("stale", svc.assistant)
            connect.assert_not_called()
            clock.side_effect = [2, 2.4, 2.41]
            payload.side_effect = [original, original, changed]
            response = connect.return_value.getresponse.return_value
            response.status = 200
            response.read.return_value = b'{"available":true}'
            self.rejected("stale", svc.assistant)
            self.assertAlmostEqual(connect.call_args.kwargs["timeout"], 1.59)
            connect.return_value.request.assert_called_once()
            connect.return_value.close.assert_called_once()
            self.assertTrue(slots.acquire(blocking=False))

    def test_gateway_connection_failure_does_not_lose_a_slot(self):
        svc = self.service
        svc.command = "GET"
        with patch.object(server, "ASSISTANT_WORKERS", server.BoundedSemaphore(1)) as slots, \
                patch.object(server, "HTTPConnection", side_effect=ConnectionRefusedError):
            self.assertEqual(svc.assistant()[1], {"available":False})
            self.assertTrue(slots.acquire(blocking=False))

    def test_private_context_checks_role_and_revision(self):
        self.service.command = "POST"
        data = {"mode":"review", "id":123, "revision":0, "lang":"zh"}
        with patch.object(self.service, "read_json", return_value=data), patch.object(server, "HTTPConnection") as connect:
            self.as_user(1)
            self.rejected("forbidden", self.service.assistant, True)
            self.as_user(3)
            self.rejected("missing", self.service.assistant, True)
            connect.assert_not_called()

    def test_sakura_language_and_unauthorized_requests_never_reach_model(self):
        self.assertEqual(server.response_language("What is RAG?", "zh"), "en")
        self.assertEqual(server.response_language("什么是 RAG", "en"), "zh")
        self.assertEqual(server.response_language("Spring Boot", "zh"), "zh")
        self.service.command = "GET"
        with patch.object(server, "HTTPConnection") as connect:
            self.as_user(1)
            self.rejected("forbidden", self.service.assistant)
            self.as_user(2)  # Invite issuer only, without delegated admin rights.
            self.rejected("forbidden", self.service.assistant)
            connect.assert_not_called()
            self.as_user(3)
            connect.return_value.request.side_effect = ConnectionRefusedError
            self.assertEqual(self.service.assistant(), (200, {"available":False}, None))

    def test_permissions_and_sessions(self):
        self.rejected("forbidden", self.access, 3, "remove")
        self.rejected("invalid", self.access, True, "grant")
        self.rejected("invalid", self.access, 1, "owner")
        self.as_user(2)
        self.rejected("forbidden", self.read, "/admin/users")
        self.rejected("forbidden", self.access, 1, "suspend")
        self.as_user(1)
        self.rejected("forbidden", self.read, "/admin/invites")
        self.rejected("forbidden", self.post, "/invite")
        self.rejected("forbidden", self.access, 1, "grant")
        self.as_user(3)
        self.access(2, "grant")
        self.as_user(2)
        self.assertEqual(self.read("/session")["delegated"], 1)
        self.rejected("forbidden", self.read, "/admin/log")
        self.rejected("forbidden", self.access, 1, "grant")
        self.rejected("forbidden", self.access, 3, "suspend")
        self.rejected("forbidden", self.access, 2, "restore")
        row, = self.read("/admin/users", "q=read")["items"]
        self.assertEqual(row["id"], 1)
        for private in ("username", "password", "email", "token"):
            self.assertNotIn(private, row)
        self.access(1, "suspend")
        self.rejected("stale", self.access, 1, "suspend")
        self.member = 1
        self.assertIsNone(self.read("/session")["name"])
        self.service.auth_limit = lambda *a: None
        with patch.object(server, "password_matches", return_value=True):
            self.rejected("suspended", self.post, "/login", username="reader", password="example")
        self.member = 2
        self.access(1, "restore", 1)
        self.as_user(3)
        self.access(2, "remove", 1)
        self.member = 2
        self.rejected("forbidden", self.read, "/admin/users")
        self.member = 3
        self.assertEqual([r["action"] for r in self.read("/admin/log")["items"]],
                         ["remove", "restore", "suspend", "grant"])

    def test_invites_registration_and_revoke(self):
        own = self.post("/invite")["code"]
        ref = self.read("/admin/invites")["items"][0]["reference"]
        self.as_user(2)
        self.assertEqual(self.read("/admin/invites")["items"], [])
        self.rejected("missing", self.post, "/admin/revoke", reference=ref)
        other = self.post("/invite")["code"]
        self.assertNotIn(other, str(self.read("/admin/invites")))
        self.as_user(3)
        self.assertEqual(len(self.read("/admin/invites")["items"]), 2)
        self.post("/admin/revoke", reference=ref)
        with server.database(write=True) as db:
            self.rejected("invalid_code", self.service.create_account, db, "newbie", "New", "stored", server.digest(own))
            _, session, _ = self.service.create_account(db, "newbie", "New", "stored", server.digest(other))
            self.assertEqual((session["invited"], session["moderator"], session["delegated"]), (1, 0, 0))
            self.rejected("invalid_code", self.service.create_account, db, "twice", "Twice", "stored", server.digest(other))

    def test_delegation_limits_and_revocation(self):
        route = "/posts/blog:example"
        self.post(route, body="Owner", submission=str(uuid4()))
        self.access(1, "grant")
        self.as_user(4)
        self.post(route, body="Reader", submission=str(uuid4()))
        self.as_user(1)
        self.post("/invite")
        reader, owner = self.read("/moderation")["items"]
        self.rejected("forbidden", self.post, "/entry/delete", id=owner["id"], revision=0)
        self.rejected("forbidden", self.post, "/entry/edit", id=reader["id"], revision=0, body="Changed")
        self.post("/entry/delete", id=reader["id"], revision=0)
        self.assertEqual([r["body"] for r in self.read(route)["items"]], ["Owner"])
        self.as_user(3)
        self.access(1, "remove", 1)
        self.assertEqual(self.read("/admin/invites")["items"], [])
