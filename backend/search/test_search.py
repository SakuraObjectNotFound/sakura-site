import json
import sqlite3
import unittest
from unittest.mock import patch

import answer
import corpus
from retrieve import retrieve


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

    def test_local_router_is_bounded_and_returns_only_known_roles(self):
        mock = {"choices":[{"message":{"content":"D"}}]}
        with patch.object(answer, "CACHE", {}), patch.object(answer, "model", return_value=mock) as generate:
            q = "Debug " + "x" * 800 + " here"
            self.assertEqual(answer.classify(q), "code")
            payload = generate.call_args.args[0]
            self.assertEqual(payload["max_tokens"], 1)
            self.assertLess(len(payload["messages"][1]["content"]), 250)
            self.assertEqual(payload["grammar"], "root ::= [ABCDEF]")
            self.assertEqual(answer.classify(q), "code")
            generate.assert_called_once()
            self.assertNotIn("Debug", str(answer.CACHE))
            for result in ["review", "zai", "A or B", "", "ABC", "https://example.com"]:
                mock["choices"][0]["message"]["content"] = result
                self.assertIsNone(answer.classify("different request"))

    def test_chinese_author_and_latin(self):
        q = "《背影》的作者是谁？"
        top = retrieve(self.db, q, "zh")[0]
        self.assertEqual(answer.summarize(q, "zh", top), "《背影》的作者是朱自清。")
        self.assertIn("rag/", retrieve(self.db, "什么是 ＲＡＧ", "zh")[0]["url"])
        self.assertFalse(retrieve(self.db, "RAG", "en"))
        self.assertFalse(retrieve(self.db, "ObjectZyxx 资料", "zh"))
        self.assertFalse(retrieve(self.db, "最新 RAG", "zh"))

    def test_worker_context_is_bounded_and_does_not_generate(self):
        db = sqlite3.connect(":memory:")
        self.db.commit()
        self.db.backup(db)
        with patch.object(answer, "index", return_value=db), patch.object(answer, "model") as generate:
            hits = answer.context("背影的作者是谁", "zh")
        self.assertEqual(hits[0]["title"], "背影")
        self.assertIn("朱自清", hits[0]["text"])
        self.assertLessEqual(len(hits[0]["text"]), 1100)
        generate.assert_not_called()

    def test_general_translation_code_and_empty_search(self):
        mock = {"choices":[{"message":{"content":"Hello world"}, "finish_reason":"stop"}]}
        with patch.object(answer, "index", side_effect=AssertionError), patch.object(answer, "model", return_value=mock):
            result = answer.answer("把今天的你好世界翻译成英文", "zh")
            self.assertEqual(result, {"answer":"Hello world","kind":"general","sources":[]})
            mock["choices"][0]["message"]["content"] = "if (x < 2) return;"
            self.assertIn("<", answer.answer("Write a short conditional", "en")["answer"])
        with patch.object(answer, "index", return_value=self.db), patch.object(answer, "model", return_value=mock):
            self.assertEqual(answer.answer("Why do leaves look green?", "en")["kind"], "general")

    def test_about_and_current_questions_do_not_hallucinate(self):
        with patch.object(answer, "model", side_effect=AssertionError):
            for lang, q in [("zh","本网站作者是谁"),("en","Who owns this site?")]:
                result = answer.answer(q, lang)
                self.assertIn("SakuraObjectNotFound", result["answer"])
                self.assertTrue(result["sources"][0]["url"].endswith("/about/"))
            self.assertIsNone(answer.site_answer("本站《背影》的作者是谁", "zh"))
            self.assertEqual(answer.answer("今天天气怎么样", "zh")["kind"], "notice")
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
        with patch.object(answer, "model") as generate:
            for hit in hits:
                self.assertEqual(answer.summarize("MCP 是什么", "zh", hit), "")
            generate.assert_not_called()

    def test_review_suggestion_filters_contacts_and_links(self):
        mock = {"choices":[{"message":{"content":"Please check the wording."}, "finish_reason":"stop"}]}
        with patch.object(answer, "model", return_value=mock) as generate:
            out = answer.staff_suggestion("review", "Email person@example.org " + "x"*400, "en")
            self.assertTrue(out["excerpt"])
            self.assertEqual(out["suggestion"], "Please check the wording.")
            self.assertNotIn("person@example.org", str(generate.call_args))
            mock["choices"][0]["message"]["content"] = "Visit https://example.org"
            self.assertEqual(answer.staff_suggestion("reply", "test", "zh")["suggestion"], "")

    def test_output_and_rate_limit(self):
        top = retrieve(self.db, "RAG", "zh")[0]
        top["text"] = "RAG 是一种根据材料回答问题的方法。"
        for bad in ("<think>thinking", "请访问 https://example.org", "回答 998877", "UNKNOWN"):
            result = {"choices": [{"message": {"content": bad}, "finish_reason": "stop"}]}
            with patch.object(answer, "model", return_value=result):
                self.assertFalse(answer.summarize("RAG", "zh", top))
        with patch("answer.time.monotonic", return_value=100):
            self.assertEqual([answer.permit("test") for _ in range(6)], [True]*5 + [False])


if __name__ == "__main__":
    unittest.main()
