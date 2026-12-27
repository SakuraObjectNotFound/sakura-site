import json
import sqlite3
import tempfile
import time
import unittest
from contextlib import closing
from http.client import HTTPConnection
from io import BytesIO
from pathlib import Path
from threading import BoundedSemaphore, Event, Thread
from unittest.mock import patch

import answer
import corpus
from retrieve import _headline_terms, retrieve


class SearchTests(unittest.TestCase):
    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        self.addCleanup(self.db.close)
        corpus.prepare(self.db)
        rows = [
            dict(title="背影", text="朱自清 · 父亲到车站送我。", href="/zh/reading/back/", date=""),
            dict(title="RAG 怎样找到出处", text="检索资料再回答。", href="/zh/blog/rag/", date="2025-01-02"),
        ]
        corpus.ingest(self.db, "zh", json.dumps(rows).encode())

    def test_health_requires_only_index(self):
        db = sqlite3.connect(":memory:")
        self.db.commit()
        self.db.backup(db)
        with patch.object(answer, "index", return_value=db):
            self.assertTrue(answer.ready())
        self.assertFalse(hasattr(answer, "model"))
        self.assertFalse(hasattr(answer, "classify"))

    def test_chinese_author_and_latin(self):
        q = "《背影》的作者是谁？"
        top = retrieve(self.db, q, "zh")[0]
        self.assertEqual(answer.summarize(q, "zh", top), "《背影》的作者是朱自清。")
        self.assertIn("rag/", retrieve(self.db, "什么是 ＲＡＧ", "zh")[0]["url"])
        self.assertFalse(retrieve(self.db, "RAG", "en"))
        self.assertFalse(retrieve(self.db, "ObjectZyxx 资料", "zh"))
        self.assertFalse(retrieve(self.db, "最新 RAG", "zh"))

    def test_repeated_titles_do_not_displace_a_guide_below_rank_fifty(self):
        rows = [dict(title=f"MQTT example {i}", text="MQTT "*10, href=f"/blog/example-{i}/", date="")
                for i in range(64)]
        rows.append(dict(title="Handbook", text="MQTT", href="/blog/ai-guide-mqtt/", date=""))
        corpus.ingest(self.db, "en", json.dumps(rows).encode())
        hits = retrieve(self.db, "Explain MQTT", "en")
        self.assertIn("ai-guide-mqtt", hits[0]["url"])

    def test_terms_are_whole_and_refresh_changes_cached_generation(self):
        _headline_terms.cache_clear()
        self.addCleanup(_headline_terms.cache_clear)
        rows = [dict(title="RAG", text="前端 AIwork", href="/zh/blog/updated/", date="")]
        corpus.ingest(self.db, "zh", json.dumps(rows).encode())
        self.assertFalse(retrieve(self.db, "RAG AI", "zh"))
        self.assertFalse(retrieve(self.db, "RAG AI", "zh"))
        self.assertEqual(_headline_terms.cache_info().hits, 1)
        rows[0]["text"] = "AI 前端"
        corpus.ingest(self.db, "zh", json.dumps(rows).encode())
        self.assertEqual(retrieve(self.db, "ＲＡＧ AI 前端", "zh")[0]["text"], "AI 前端")
        self.assertEqual(_headline_terms.cache_info().misses, 2)
        self.assertLessEqual(_headline_terms.cache_info().maxsize, 128)

    def test_worker_context_is_bounded_and_does_not_generate(self):
        db = sqlite3.connect(":memory:")
        self.db.commit()
        self.db.backup(db)
        with patch.object(answer, "index", return_value=db):
            hits = answer.context("背影的作者是谁", "zh")
        self.assertEqual(hits[0]["title"], "背影")
        self.assertIn("朱自清", hits[0]["text"])
        self.assertLessEqual(len(hits[0]["text"]), 1100)

    def test_public_results_hide_raw_text_and_empty_search_is_honest(self):
        with patch.object(answer, "index", return_value=self.db):
            result = answer.answer("背影的作者是谁", "zh")
        self.assertEqual(result["answer"], "《背影》的作者是朱自清。")
        self.assertNotIn("text", result["sources"][0])
        for lang, q in [("zh", "本网站作者是谁"), ("en", "Who owns this site?")]:
            self.assertIn("SakuraObjectNotFound", answer.answer(q, lang)["answer"])
        self.assertIsNone(answer.site_answer("本站《背影》的作者是谁", "zh"))

    def test_current_questions_do_not_hallucinate(self):
        with patch.object(answer, "index", return_value=self.db):
            self.assertEqual(answer.answer("今天的汇率", "zh")["kind"], "notice")

    def test_fetch_preserves_previous_index(self):
        with self.assertRaises(ValueError):
            corpus.ingest(self.db, "zh", b"[]")
        with self.assertRaises(ValueError):
            corpus.ingest(self.db, "zh", b'[{"href":"//untrusted.invalid"}]')
        self.assertEqual(self.db.execute("SELECT count(*) FROM docs").fetchone()[0], 2)

    def test_feed_sources_and_staleness(self):
        xml = b"""<rss><channel>
          <item><title>News</title><link>https://openai.com/news/1</link>
            <pubDate>Thu, 09 May 2024 10:00:00 GMT</pubDate></item>
          <item><title>Other</title><link>https://other.invalid/2</link>
            <pubDate>Thu, 09 May 2024 10:00:00 GMT</pubDate></item></channel></rss>"""
        corpus.ingest(self.db, "OpenAI", xml)
        self.db.execute("UPDATE docs SET published=date('now') WHERE source='OpenAI'")
        self.assertEqual(len(retrieve(self.db, "OpenAI 最新消息", "zh")), 1)
        self.db.execute("UPDATE refresh SET checked=0")
        self.assertFalse(retrieve(self.db, "OpenAI 最新消息", "zh"))
        with self.assertRaises(ValueError):
            list(corpus.feed_rows(b"<!DOCTYPE rss><rss/>", "OpenAI"))

    def test_release_atom(self):
        xml = b"""<feed xmlns="http://www.w3.org/2005/Atom"><entry><title>v2.5.0</title>
          <link href="https://github.com/spring-projects/spring-boot/releases/tag/v2.5.0"/>
          <updated>2025-01-01T10:00:00Z</updated></entry></feed>"""
        corpus.ingest(self.db, "Spring Boot", xml)
        top = retrieve(self.db, "spring boot version", "en")[0]
        self.assertIn("v2.5.0", answer.summarize("version", "en", top))

    def test_skip_redirected_samples_and_accept_merged_entries(self):
        raw = json.dumps([
            {"id": "blog:old", "record": True},
            {"id": "blog:joint", "title": "Guide", "date": "2026-12-26", "revision": "1",
             "chapters": [["rag", "References"]]},
            {"id": "reading:back", "title": "背影", "date": "", "byline": "朱自清"}
        ]).encode()
        with patch.object(corpus, "download", side_effect=[raw, b'<div class="prose">guide</div>']) as fetch:
            corpus.sync_site(self.db, "zh")
        self.assertEqual(fetch.call_count, 2)
        self.assertTrue(fetch.call_args.args[0].endswith("/blog/joint/"))
        actual = {row[0] for row in self.db.execute("SELECT title FROM docs")}
        self.assertEqual(actual, {"Guide", "背影"})

    def test_failed_page_and_multi_round_update_preserve_last_complete_index(self):
        rows = [{"id": "blog:page-" + str(i), "title": str(i), "revision": "one", "date": ""}
                for i in range(7)]
        raw = json.dumps(rows).encode()
        page = b'<div class="prose">first</div>'
        with patch.object(corpus, "download", side_effect=[raw, page, OSError("offline")]):
            with self.assertRaises(OSError):
                corpus.sync_site(self.db, "zh")
        self.assertEqual(self.db.execute("SELECT count(*) FROM docs").fetchone()[0], 2)
        with patch.object(corpus, "download", side_effect=[raw] + [page]*5):
            corpus.sync_site(self.db, "zh")
        self.assertEqual(self.db.execute("SELECT count(*) FROM docs").fetchone()[0], 2)
        with patch.object(corpus, "download", side_effect=[raw, page]) as fetch:
            corpus.sync_site(self.db, "zh")
        self.assertEqual(fetch.call_count, 2)
        self.assertEqual(self.db.execute("SELECT count(*) FROM docs").fetchone()[0], 7)
        rows[2]["revision"] = "two"
        change = json.dumps(rows).encode()
        with patch.object(corpus, "download", side_effect=[change, b'<div class="prose">corrected</div>', change]) as fetch:
            corpus.sync_site(self.db, "zh")
            corpus.sync_site(self.db, "zh")
        self.assertEqual(fetch.call_count, 3)
        self.assertEqual(self.db.execute("SELECT snippet FROM docs WHERE title='2'").fetchone()[0], "corrected")

    def test_shrunken_catalog_keeps_previous_documents(self):
        raw = json.dumps([{"id": "blog:rag", "title": "RAG 怎样找到出处", "date": "2025-01-02"}]).encode()
        with patch.object(corpus, "download", return_value=raw):
            with self.assertRaisesRegex(ValueError, "incomplete catalog"):
                corpus.sync_site(self.db, "zh")
        self.assertEqual(self.db.execute("SELECT count(*) FROM docs").fetchone()[0], 2)

    def test_catalog_refresh(self):
        raw = json.dumps([{"id":"blog:rag", "title":"RAG 怎样找到出处", "date":"2025-01-02"},
                          {"id":"reading:back", "title":"背影", "date":"", "byline":"朱自清"},
                          {"id":"blog:new", "title":"发布说明", "date":"2025-02-01"}]).encode()
        page = b'<meta name="description" content="About"><div class="prose">new<pre>ignore</pre></div>'
        with patch.object(corpus, "download", side_effect=[raw, page, raw]) as fetch:
            corpus.sync_site(self.db, "zh")
            corpus.sync_site(self.db, "zh")
            self.assertEqual(fetch.call_count, 3)
        hit = retrieve(self.db, "站内发布说明", "zh")[0]
        self.assertEqual(hit["text"], "About new")
        self.assertEqual(hit["url"], "https://objectnotfound.top/zh/blog/new/")

    def test_definitions_prefer_guides_and_skip_release_notes(self):
        rows = [
            dict(title="MCP 适配包", text="MCP MCP changes", href="/zh/blog/ai-wheel-mcp/", date=""),
            dict(title="第一次用 MCP", text="MCP 客户端连接服务", href="/zh/blog/ai-guide-mcp/", date=""),
        ]
        corpus.ingest(self.db, "zh", json.dumps(rows).encode())
        hits = retrieve(self.db, "MCP 是什么", "zh")
        self.assertIn("guide", hits[0]["url"])
        for hit in hits:
            self.assertEqual(answer.summarize("MCP 是什么", "zh", hit), "")

    def test_semantic_candidates_and_public_limit(self):
        rows = [dict(title=f"天气变化 {i}", text="天气变化", href=f"/zh/blog/example-{i}/", date="")
                for i in range(9)]
        corpus.ingest(self.db, "zh", json.dumps(rows).encode())
        q = "本站语义搜索天气变化相关文章"
        self.assertEqual(len(retrieve(self.db, q, "zh")), 3)
        self.assertEqual(len(retrieve(self.db, q, "zh", limit=6)), 6)

    def test_rate_limit(self):
        with patch("answer.time.monotonic", return_value=100) as now, patch.object(answer, "BUCKETS", {}):
            self.assertEqual([answer.permit("test") for _ in range(6)], [True]*5 + [False])
            for i in range(2047):
                self.assertTrue(answer.permit(str(i)))
            self.assertFalse(answer.permit("overflow"))
            self.assertTrue(answer.permit("0"))
            now.return_value = 120
            self.assertTrue(answer.permit("overflow"))
            self.assertEqual(len(answer.BUCKETS), 1)
            self.assertTrue(answer.permit("test"))

    def test_readers_see_wal_commits_removal_and_refreshed_dates(self):
        with tempfile.TemporaryDirectory() as tmp, patch.object(answer, "DB", Path(tmp) / "search.db"):
            with closing(sqlite3.connect(answer.DB)) as writer, answer.Server(("127.0.0.1", 0), answer.Service) as http:
                corpus.prepare(writer)
                original = [dict(title="RAG", text="one", href="/blog/rag/", date="")]
                corpus.ingest(writer, "en", json.dumps(original).encode())
                with http.reader() as first, http.reader() as second:
                    self.assertIsNot(first, second)
                    for db in (first, second):
                        self.assertEqual(retrieve(db, "RAG", "en")[0]["text"], "one")
                replacement = [dict(title="MQTT", text="two", href="/blog/mqtt/", date="")]
                corpus.ingest(writer, "en", json.dumps(replacement).encode())
                with http.reader() as a, http.reader() as b:
                    self.assertEqual({a, b}, {first, second})
                    for db in (a, b):
                        self.assertFalse(retrieve(db, "RAG", "en"))
                        self.assertEqual(retrieve(db, "MQTT", "en")[0]["text"], "two")
                self.assertEqual(writer.execute("PRAGMA wal_checkpoint(TRUNCATE)").fetchone()[0], 0)
                xml = b"""<rss><channel><item><title>RAG</title><link>https://openai.com/news/1</link>
                    <pubDate>Thu, 09 May 2024 10:00:00 GMT</pubDate></item></channel></rss>"""
                corpus.ingest(writer, "OpenAI", xml)
                with writer:
                    writer.execute("UPDATE docs SET published=date('now') WHERE source='OpenAI'")
                for seconds, expected in ((0, 1), (1801, 0), (0, 1)):
                    with writer:
                        writer.execute("UPDATE refresh SET checked=? WHERE source='OpenAI'",
                                       (int(time.time())-seconds,))
                    self.assertEqual(len(answer.context("OpenAI news today", "en", http.reader)), expected)
            for db in (first, second):
                with self.assertRaises(sqlite3.ProgrammingError):
                    db.execute("SELECT 1")

    def test_reader_discards_failed_connections_and_switches_index(self):
        with tempfile.TemporaryDirectory() as tmp, answer.Server(("127.0.0.1", 0), answer.Service) as http:
            for i in (1, 2):
                with patch.object(answer, "DB", Path(tmp) / f"{i}.db"):
                    with closing(sqlite3.connect(answer.DB)) as writer:
                        writer.execute(f"PRAGMA user_version={i}")
                    with http.reader() as db:
                        self.assertEqual(db.execute("PRAGMA user_version").fetchone()[0], i)
            with patch.object(answer, "DB", Path(tmp) / "2.db"):
                with self.assertRaises(sqlite3.OperationalError), http.reader() as reader:
                    self.assertIs(reader, db)
                    reader.execute("CREATE TABLE forbidden (id)")
                self.assertEqual(http.idle, [])
                with self.assertRaises(sqlite3.ProgrammingError):
                    reader.execute("SELECT 1")

    def test_fifo_handoff_cannot_be_taken_by_newcomers(self):
        slots = answer.ReadSlots(1)
        self.assertTrue(slots.acquire(timeout=0))
        self.assertFalse(slots.acquire(timeout=0))
        order = []
        # Allow each worker to signal that it has joined the queue before starting the next.
        entered = Event()

        class Waiting(Event):
            def wait(self, timeout=None):
                entered.set()
                return super().wait(timeout)

        def worker(index):
            if slots.acquire(timeout=2):
                order.append(index)
                slots.release()

        with patch("sakura_metrics.Event", Waiting):
            threads = [Thread(target=worker, args=(i,)) for i in range(4)]
            for thread in threads:
                entered.clear()
                thread.start()
                self.assertTrue(entered.wait(1))
            slots.release()
            for thread in threads:
                thread.join(3)
        self.assertEqual(order, [0, 1, 2, 3])
        self.assertTrue(slots.acquire(timeout=0))
        slots.release()
        with self.assertRaises(ValueError):
            slots.release()

    def test_deadline_race_does_not_lose_the_handoff(self):
        slots = answer.ReadSlots(1)
        self.assertTrue(slots.acquire(timeout=0))

        class AtDeadline(Event):
            def wait(self, timeout=None):
                slots.release()
                return False

        with patch("sakura_metrics.Event", AtDeadline):
            self.assertTrue(slots.acquire(timeout=0))
        self.assertFalse(slots.acquire(timeout=0))
        slots.release()

    def test_each_request_is_limited_before_admission_and_responses_release_slots(self):
        with answer.Server(("127.0.0.1", 0), answer.Service) as http:
            test = self

            class Reply:
                path = "/ask"
                command = "POST"
                server = http

                def send(self, **result):
                    self.result = result
                    if not result.get("busy"):
                        test.assertTrue(answer.SLOT.acquire(blocking=False))
                        answer.SLOT.release()

            with patch.object(answer, "SLOT", BoundedSemaphore(1)), patch.object(answer, "BUCKETS", {}), \
                    patch.object(answer, "context", return_value=[]) as search, \
                    patch("answer.time.monotonic", return_value=100):
                reply = Reply()
                for endpoint in ("/ask", "/context"):
                    reply.path = endpoint
                    for request in range(6):
                        payload = json.dumps(dict(question="Who is the site owner?", lang="en",
                                                  visitor="same user")).encode()
                        reply.rfile = BytesIO(payload)
                        reply.headers = {"Content-Length": str(len(payload))}
                        answer.Service.do_POST(reply)
                        self.assertEqual(reply.result.get("busy", False), request == 5)
                self.assertEqual(search.call_count, 5)
                self.assertEqual(http.metrics.events["rate_limited"], 2)

    def test_busy_service_returns_uncached_hint_without_question_or_visitor_logs(self):
        with answer.Server(("127.0.0.1", 0), answer.Service) as http:
            worker = Thread(target=http.serve_forever, args=(0.02,), daemon=True)
            worker.start()
            try:
                with patch.object(answer, "SLOT", BoundedSemaphore(0)), patch.object(answer, "BUCKETS", {}):
                    with closing(HTTPConnection(*http.server_address, timeout=2)) as client:
                        body = json.dumps(dict(question="private phrase", lang="en", visitor="private user"))
                        client.request("POST", "/ask", body)
                        reply = client.getresponse()
                        self.assertEqual(reply.status, 200)
                        self.assertEqual(reply.getheader("Retry-After"), "1")
                        self.assertEqual(reply.getheader("Cache-Control"), "no-store")
                        self.assertEqual(json.loads(reply.read()), {"available": True, "busy": True})
            finally:
                http.shutdown()
                worker.join()
            self.assertEqual(http.metrics.warning_mib, 307)
            self.assertEqual(http.metrics.requests["POST /ask"]["busy"], 1)
            self.assertNotIn("private", repr(http.metrics.requests))


if __name__ == "__main__":
    unittest.main()
