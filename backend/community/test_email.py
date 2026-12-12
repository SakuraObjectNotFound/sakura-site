import re
import tempfile
import time
import unittest
from email import policy
from email.parser import BytesParser
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

import server


class VerificationTest(unittest.TestCase):
    email = "test@example.org"
    sender = "objectnotfound <sender@example.org>"

    def test_bilingual_purpose_and_mime(self):
        for lang in ("zh", "en"):
            for purpose in ("register", "bind"):
                with self.subTest(lang=lang, purpose=purpose):
                    code = "003158"
                    message = server.verification_message(self.sender, self.email, code, purpose, lang)
                    wire = message.as_bytes(policy=policy.SMTP)
                    parsed = BytesParser(policy=policy.default).parsebytes(wire)
                    self.assertFalse(parsed.defects)
                    self.assertEqual(parsed.get_content_type(), "multipart/alternative")
                    self.assertEqual([p.get_content_type() for p in parsed.iter_parts()], ["text/plain", "text/html"])
                    self.assertIn("objectnotfound", parsed["Subject"])
                    self.assertNotIn(code, parsed["Subject"])
                    self.assertEqual(parsed["To"], self.email)
                    self.assertTrue(parsed["Date"] and parsed["Message-ID"])
                    url = "https://objectnotfound.top/" + ("zh/" if lang=="zh" else "") + "account/"
                    url += "?view=register#account" if purpose=="register" else "#account"
                    for part in parsed.iter_parts():
                        body = part.get_content()
                        self.assertEqual(body.count(code), 1)
                        self.assertIn("10 分钟" if lang=="zh" else "10 minutes", body)
                        self.assertIn(url, body)
                        self.assertNotIn(self.email, body)
                        self.assertNotIn("zhongjiarong.eu.cc", body)
                        self.assertNotRegex(body, "<(?:img|script|form)\\b")
                        self.assertEqual(bool(re.search(r'[\u4e00-\u9fff]',body)), lang=="zh")
                        if part.get_content_type()=="text/html":
                            self.assertEqual(re.findall('href="(.*?)"',body), [url])

    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.addCleanup(setattr,server,"DB",server.DB)
        server.DB = Path(directory.name) / "test.db"
        server.initialize()
        self.service = object.__new__(server.Service)
        self.service.server = SimpleNamespace(proxy_key="test-key")
        self.service.current_user = lambda db: {"id": 41}
        self.service.auth_limit = lambda *args: None

    def test_scope_and_single_use(self):
        with patch.object(server, "send_email_code") as send:
            self.service.email_code(dict(email=self.email, purpose="bind", lang="zh"))
            email, code, purpose, lang = send.call_args.args
            self.assertEqual((email, purpose, lang), (self.email, "bind", "zh"))
            with server.database(write=True) as db:
                self.assertFalse(self.service.check_email_code(db, email, code))
                self.assertFalse(self.service.check_email_code(db, email, code, bind_to=42))
                self.assertTrue(self.service.check_email_code(db, email, code, bind_to=41))
                self.assertFalse(self.service.check_email_code(db, email, code, bind_to=41))
            self.service.email_code({"email":self.email})
            email, code, purpose, lang = send.call_args.args
            self.assertEqual((purpose, lang), ("register", "en"))
            with server.database(write=True) as db:
                self.assertFalse(self.service.check_email_code(db, email, code, bind_to=41))
                self.assertTrue(self.service.check_email_code(db, email, code))

    def test_unauthorized_and_expired(self):
        self.service.current_user = lambda db: None
        with patch.object(server, "send_email_code") as send:
            for fields, status in [({"purpose":"bind"},401),({"lang":"invalid"},400),({"purpose":"other"},400)]:
                with self.assertRaises(server.ApiError) as failure:
                    self.service.email_code(dict(email=self.email, **fields))
                self.assertEqual(failure.exception.status, status)
            send.assert_not_called()
            self.service.email_code({"email":self.email})
            email, code, _, _ = send.call_args.args
            with server.database(write=True) as db:
                db.execute("UPDATE email_codes SET expires=?",(int(time.time()),))
                self.assertFalse(self.service.check_email_code(db, email, code))

    def test_failure_does_not_delete_a_newer_code(self):
        def failure(email, *args):
            with server.database(write=True) as db:
                db.execute("UPDATE email_codes SET code=? WHERE email=?", ("replacement", email))
            raise server.ApiError(503,"email_failed")
        with patch.object(server, "send_email_code", side_effect=failure):
            with self.assertRaises(server.ApiError):
                self.service.email_code({"email":self.email})
        with server.database() as db:
            self.assertEqual(db.execute("SELECT code FROM email_codes").fetchone()[0], "replacement")
