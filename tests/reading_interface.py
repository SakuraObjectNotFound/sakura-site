"""Exercise search, language switching and local reading controls on the built site."""
from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import unquote
import os
import re
import unittest

from playwright.sync_api import expect, sync_playwright

from site_navigation import NavigationFiles


class ReadingInterface(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        dist = Path(__file__).resolve().parents[1] / "dist"
        if not (dist / "index.html").exists():
            raise RuntimeError("Run npm run build first.")
        server = ThreadingHTTPServer(("127.0.0.1", 0), partial(NavigationFiles, directory=dist))
        Thread(target=server.serve_forever, daemon=True).start()
        cls.addClassCleanup(server.server_close)
        cls.addClassCleanup(server.shutdown)
        cls.base = f"http://127.0.0.1:{server.server_port}"
        pw = sync_playwright().start()
        cls.addClassCleanup(pw.stop)
        cls.browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
        cls.addClassCleanup(cls.browser.close)

    def test_onnx_examples_read_the_fenced_output(self):
        for prefix in ('/zh', ''):
            self.page.goto(self.base + prefix + '/blog/ai-onnx-thresholdedrelu/')
            expect(self.page.locator('.tensor-list samp').first).to_contain_text('0 / 60')
            self.page.goto(self.base + prefix + '/blog/ai-onnx-flatten-axis1/')
            expect(self.page.locator('.prose')).to_contain_text('[0, 20]')

    def test_paths_and_exercise_reading(self):
        page = self.page
        for prefix, width in [('/zh', 390), ('', 1280)]:
            page.set_viewport_size({'width': width, 'height': 850})
            page.goto(self.base + prefix + '/learn/#practice')
            expect(page.locator('#practice')).to_be_visible()
            steps = page.locator('#practice [data-step]')
            expect(steps).to_have_count(17)
            expect(steps.locator('a.lesson-reading')).to_have_count(17)
            page.locator('a[href="#stage-3"]').click()
            expect(page.locator('#stage-3')).to_be_in_viewport()
            page.goto(self.base + prefix + '/blog/ai-prompt-acceptance/')
            page.locator('[data-lesson-done]').check()
            page.locator('.lesson-link > a').click()
            expect(page.locator('#ai [data-continue]')).to_have_attribute(
                'href', prefix + '/blog/ai-context-and-examples/')
            page.locator('#ai [data-step="mail"] input').uncheck()
            expect(page.locator('#ai [data-continue]')).to_have_attribute(
                'href', prefix + '/blog/ai-prompt-acceptance/')

    def test_merged_sections_keep_bookmarks_and_discussions(self):
        for width, slug, earlier in [
            (390, 'ai-onnx-flatten-axis1', 'ai-onnx-flatten-axis2'),
            (1440, 'java-workshop-money-scale', 'java-extract-cents')
        ]:
            self.page.set_viewport_size({"width": width, "height": 850})
            path = "/blog/" + slug + "/"
            query = "?from=" + earlier + "#case-" + earlier
            self.page.goto(self.base + "/zh" + path + query)
            for prefix in ["/zh", ""]:
                if not prefix:
                    self.page.locator("article a[data-language-switch]").click()
                expect(self.page).to_have_url(self.base + prefix + path + query)
                expect(self.page.locator("[data-thread]")).to_have_attribute("data-thread", "blog:" + earlier)
                expect(self.page.locator("[data-article]")).to_have_attribute("data-article", "blog:" + earlier)
                expect(self.page.locator("#case-" + earlier)).to_have_count(1)
                self.assertFalse(self.page.evaluate("document.documentElement.scrollWidth > innerWidth + 1"))
            self.page.goto(self.base + path + "?from=unknown")
            expect(self.page.locator("[data-thread]")).to_have_attribute("data-thread", "blog:" + slug)

    def setUp(self):
        self.page = self.browser.new_page(viewport={"width": 390, "height": 840},
                                          reduced_motion="reduce")
        self.addCleanup(self.page.close)
        self.page.set_default_timeout(4500)
        self.errors = []
        self.page.on("pageerror", lambda err: self.errors.append(str(err)))
        self.page.route("**/api/community/**", lambda r: r.abort())

    def tearDown(self):
        self.assertEqual(self.errors, [])

    def test_guide_search_and_old_reading_links(self):
        page = self.page
        page.goto(self.base + "/zh/")
        search = page.locator("#library-search")
        results = page.locator("#library-results li a")
        search.fill("一个包为什么不能被别的模块访问")
        expect(results.first).to_have_attribute("href", "/zh/reading/field-jdk-runtime/#case-028-jep-261")
        search.fill("java-ai-workshop-rffusion")
        expect(results.first).to_have_attribute("href", "/zh/blog/java-hybrid-search-replay/#case-java-ai-workshop-rffusion")
        page.goto(self.base + "/zh/reading/field-publishing-cache/?from=072-rfc-9111#case-072-rfc-9111")
        expect(page.locator("[data-thread]")).to_have_attribute("data-thread", "reading:072-rfc-9111")
        expect(page.locator("[data-article]")).to_have_attribute("data-article", "reading:072-rfc-9111")
        expect(page.locator("[data-previous][aria-current]")).to_contain_text("RFC 9111")
        expect(page.locator("a[data-language-switch]").first).to_have_attribute(
            "href", re.compile(r"/reading/field-publishing-cache/\?from=072-rfc-9111#case-072-rfc-9111$"))

    def test_role_sections_keep_the_guide_discussion(self):
        page = self.page
        for prefix in ['/zh', '']:
            page.goto(self.base + prefix + '/ai/roles/')
            target = prefix + '/blog/ai-joint-review/'
            links = page.locator('a[href^="' + target + '#case-ai-roles-"]')
            expect(links).to_have_count(3)
            for href in links.evaluate_all("ls => ls.map(a => a.getAttribute('href'))"):
                page.goto(self.base + href)
                expect(page.locator(href.split('/')[-1])).to_have_count(1)
                expect(page.locator('[data-thread]')).to_have_attribute('data-thread', 'blog:ai-joint-review')
        page.locator('article a[data-language-switch]').click()
        expect(page).to_have_url(self.base + '/zh' + href)
        expect(page.locator('[data-article]')).to_have_attribute('data-article', 'blog:ai-joint-review')

    def test_interactive_guide_boundaries(self):
        page = self.page
        for slug, initial, key, expected in [
            ("java-draft-token-ledger", "70.00 tokens/s", "ArrowLeft", "60.00 tokens/s"),
            ("java-inference-batch-budget", "11 pages", "ArrowLeft", "10 pages"),
            ("java-hybrid-search-replay", "B leads", "ArrowLeft", "Tie"),
            ("java-retry-capacity", "360 attempts", "ArrowLeft", "240 attempts"),
            ("java-classifier-operating-point", "B saves 20", "ArrowRight", "Tie"),
            ("ai-context-and-examples", "Over by 60", "ArrowLeft", "Over by 59"),
            ("ai-joint-review", "Shortfall 7", "ArrowLeft", "Shortfall 6"),
        ]:
            page.goto(self.base + "/blog/" + slug + "/")
            lab = page.locator("[data-lab]")
            output = lab.locator("output")
            expect(output).to_contain_text(initial)
            lab.locator("input").first.press(key)
            expect(output).to_contain_text(expected)
            lab.get_by_role("button", name="Reset", exact=True).click()
            expect(output).to_contain_text(initial)

    def test_search_and_retry(self):
        page = self.page
        requests = []

        def fail_once(route):
            requests.append(route.request.url)
            if len(requests) == 1:
                route.fulfill(status=503)
            else:
                route.continue_()

        page.route("**/_astro/catalog-zh-*.json", fail_once)
        page.goto(self.base + "/zh/")
        self.assertFalse(requests)
        page.keyboard.press("/")
        field = page.locator("#library-search")
        expect(field).to_be_focused()
        field.fill("朱自清")
        more = page.locator("[data-more-results]")
        expect(more).to_have_text("重试")
        expect(page.locator(".featured-card")).to_be_visible()
        more.click()
        results = page.locator("#library-results li a")
        expect(results.filter(has_text="背影")).to_have_attribute("href", re.compile("/zh/reading/"))
        field.fill("Java")
        expect(results).to_have_count(8)
        more.click()
        expect(results).to_have_count(16)
        field.fill("no-results-qzxz54")
        expect(page.locator("#library-results output")).to_contain_text("没有找到")
        field.press("Escape")
        expect(page.locator("#library-results")).to_be_hidden()
        self.assertNotIn("?q=", page.url)
        field.fill("ＭＣＰ")
        expect(results.first).to_be_visible()
        self.assertEqual(len(requests), 2)
        page.reload()
        expect(field).to_have_value("ＭＣＰ")
        expect(results.first).to_be_visible()

    def test_sakura_is_hidden_for_guests_and_ordinary_accounts(self):
        page = self.page
        seen = []
        page.route("**/api/community/assistant", lambda r: (seen.append(r.request.method), r.fulfill(json={"available":True})))
        page.goto(self.base + "/zh/?q=Java")
        expect(page.locator("#library-results ul a").first).to_be_visible()
        expect(page.locator("[data-assistant]")).to_be_hidden()
        page.route("**/api/community/session", lambda r: r.fulfill(json={"member": 1, "name":"Reader", "invited":0}))
        page.evaluate("localStorage.setItem('sakura-session-hint-v1','member')")
        page.reload()
        expect(page.locator("#library-results ul a").first).to_be_visible()
        expect(page.locator("[data-assistant]")).to_be_hidden()
        self.assertEqual(seen, [])

    def test_general_asks_keep_code_out_of_url_and_render_untrusted_text_safely(self):
        page = self.page
        sent = []
        def reply(route):
            if route.request.method == "GET":
                return route.fulfill(json={"available":True})
            sent.append(route.request.post_data_json)
            return route.fulfill(json={"available":True, "provider":"silicon", "model":"Qwen/Qwen3-8B", "role":"translate", "kind":"general",
                                       "answer":"Hello, world! if (x < 3) <b>text</b>", "sources":[]})

        page.route("**/api/community/session", lambda r:r.fulfill(json={"member":8,"name":"Invited","invited":1}))
        page.route("**/api/community/assistant", reply)
        page.goto(self.base + "/zh/")
        page.locator("[data-sakura-intro] button").click()
        field = page.locator("#sakura-question")
        expect(field).to_be_focused()
        query = "请翻译这段文字并保留代码换行\n" + "Hello, world! " * 20
        field.fill(query)
        self.assertNotIn("?", page.url)
        field.press("Control+Enter")
        expect(page.locator("#library-answer")).to_contain_text("if (x < 3) <b>text</b>")
        expect(page.locator("#library-answer b")).to_have_count(0)
        expect(page.locator("[data-assistant]")).to_contain_text("通用回答")
        expect(page.locator("[data-assistant]")).to_contain_text("翻译 · SiliconFlow · Qwen/Qwen3-8B")
        self.assertEqual(sent,[{"question":query.strip(),"lang":"zh"}])
        self.assertNotIn("?", page.url)
        page.locator("[data-close-sakura]").click()
        expect(field).to_be_hidden()
        expect(field).to_have_value("")
        expect(page.locator("[data-assistant]")).to_be_hidden()
        self.assertLessEqual(page.evaluate("document.body.scrollWidth"),390)

    def test_sakura_dispatches_upload_only_on_send_and_shows_safe_results(self):
        page = self.page
        sent = []

        def reply(route):
            if route.request.method == "GET":
                return route.fulfill(json={"available": True, "media": True})
            sent.append(route.request.post_data_json)
            if "attachment" in sent[-1]:
                self.assertEqual(route.request.headers["x-sakura-media"], "1")
                return route.fulfill(json={"available": True, "role": "ocr", "provider": "sfOCR",
                                           "model": "PaddlePaddle/PaddleOCR-VL-1.5", "answer": "<b>text</b>"})
            return route.fulfill(json={"available": True, "role": "draw", "provider": "sfDraw",
                                       "model": "Kwai-Kolors/Kolors", "answer": "Ready",
                                       "image": "https://cdn.example.org/picture.png"})

        page.route("**/api/community/session", lambda r: r.fulfill(json={"member": 8, "name": "Invited", "invited": 1}))
        page.route("**/api/community/assistant", reply)
        page.route("https://cdn.example.org/**", lambda r: r.abort())
        page.goto(self.base + "/zh/")
        page.locator("[data-sakura-intro] button").click()
        tool = page.locator("[data-sakura-media] select")
        expect(tool).to_be_visible()
        file = page.locator("[data-sakura-media] input")
        file.set_input_files({"name":"secret.png", "mimeType":"image/png", "buffer":b"\x89PNG\r\n\x1a\n"+b"x"*19000})
        expect(page.locator("[data-remove-file]")).to_be_visible()
        self.assertEqual(sent, [])
        self.assertLessEqual(page.evaluate("document.body.scrollWidth"), 390)
        page.locator("[data-assistant] button").click()
        expect(page.locator("#library-answer")).to_have_text("<b>text</b>")
        expect(page.locator("#library-answer b")).to_have_count(0)
        self.assertNotIn("secret.png", str(sent))
        self.assertEqual(sent[0]["question"], "")
        self.assertEqual(sent[0]["attachment"]["type"], "image/png")
        expect(page.locator("[data-remove-file]")).to_be_hidden()
        tool.select_option("draw")
        expect(file).to_be_hidden()
        page.locator("#sakura-question").fill("海边的樱花")
        page.locator("[data-assistant] button").click()
        expect(page.locator("[data-assistant] a img")).to_have_attribute("referrerpolicy", "no-referrer")
        self.assertEqual(sent[1], {"question":"海边的樱花", "lang":"zh", "action":"draw"})
        self.assertNotIn("?", page.url)
        page.locator("[data-close-sakura]").click()
        expect(page.locator("[data-assistant] img")).to_have_count(0)

    def test_owner_can_choose_and_test_zai(self):
        page = self.page
        status = {"mode":"auto", "version":0, "local":True, "locked":False, "reserved":0, "metrics":{},
                  "preferences":{}, "routes":{"chat":{"choices":["glm","zai"],"next":["glm","zai"]},
                                              "review":{"choices":["glm"],"next":["glm","local"]}},
                  "models":{"glm":"GLM", "zai":"glm-4.7-flash", "silicon":"Qwen/Qwen3-8B","sfZ1":"THUDM/GLM-Z1-9B-0414"},
                  "inbox":{"months":["2026-12"],"sources":{"OpenAI":{"status":"ok","checked":1797320918417}},
                           "items":[{"title":"<b>New model</b>","date":1797320918417,"source":"OpenAI",
                                     "url":"https://openai.com/index/example","topic":"模型"}]},
                  "daily":{"day":"2026-12-15","status":"done","last":{
                      "date":"2026-12-15","total":85,"checkedAt":1797320918417,"zero":["Qwen/Qwen3-8B"],
                      "promo":[],"review":[],"comparedWith":"2026-12-14","added":[],"removed":["A/B"],
                      "risks":[],"notes":[],"summaryState":"ok","summary":"已核对价格 <b>仅供参考</b>"}},
                  "tools":{"sfDraw":"Kwai-Kolors/Kolors","sfRank":"BAAI/bge-reranker-v2-m3"},
                  "silicon":{"sfDraw":{"requests":1,"rpm":2,"images":9,"ipd":400},"sfZ1":{"requests":2,"rpm":15,"tokens":1234,"tpm":48000}},
                  "usage":{}, "limits":{"zai":30, "cloudflare":90}}

        def respond(route):
            path = route.request.url.split("/api/community/")[1]
            if path == "session":
                return route.fulfill(json={"member":9, "name":"Owner", "moderator":2, "invited":0, "setup":0})
            if path == "admin/sakura?archive=2026-12":
                return route.fulfill(json={"items":[{"title":"Voyager","source":"OpenAI","topic":"研究",
                                        "date":1797320918417,"url":"https://openai.com/index/voyager","reason":"covered"}]})
            if path == "admin/sakura":
                if route.request.method == "POST":
                    if not status["version"]:
                        self.assertEqual(route.request.post_data_json, {"mode":"auto","version":0,"changes":{"chat":"zai"}})
                        status["preferences"]["chat"] = "zai"
                        status["routes"]["chat"]["next"] = ["zai","glm"]
                        status.update(version=1)
                    else:
                        self.assertEqual(route.request.post_data_json, {"mode":"zai","version":1})
                        status.update(mode="zai", version=2)
                return route.fulfill(json=status)
            if path == "assistant":
                self.assertEqual(route.request.post_data_json, {"lang":"zh","question":"孔乙己是谁写的？","testProvider":"zai"})
                status["usage"]["zai"] = 1
                return route.fulfill(json={"available":True, "provider":"zai", "role":"research", "routing":"manual", "answer":"鲁迅。[1]"})
            return route.fulfill(json={"items":[]})

        page.route("**/api/community/**", respond)
        page.goto(self.base + "/zh/admin/#staff-sakura")
        expect(page.locator("#sakura-usage")).to_contain_text("7,200")
        page.locator("#sakura-total").click()
        page.get_by_label("选题分类").select_option("模型")
        expect(page.locator("#sakura-inbox a")).to_contain_text("<b>New model</b>")
        expect(page.locator("#sakura-inbox b")).to_have_count(0)
        month = page.get_by_label("选题记录")
        month.select_option("2026-12")
        expect(page.locator("#sakura-inbox a")).to_contain_text("Voyager")
        expect(page.locator("#sakura-inbox li")).to_contain_text("已采用")
        page.get_by_label("选题分类").select_option("研究")
        initial_viewport = page.viewport_size
        page.set_viewport_size({"width":360,"height":860})
        self.assertLessEqual(page.evaluate("document.documentElement.scrollWidth"),360)
        month.select_option("")
        expect(page.locator("#sakura-inbox a")).to_contain_text("<b>New model</b>")
        page.set_viewport_size(initial_viewport)
        expect(page.locator("#sakura-models")).to_contain_text("0 / 30")
        expect(page.locator("#sakura-routes")).to_contain_text("日常问答")
        expect(page.locator("#sakura-models")).to_contain_text("站内检索")
        expect(page.locator("#sakura-models")).to_contain_text("SQLite 全文检索")
        expect(page.locator("#sakura-daily")).to_contain_text("已核对价格")
        expect(page.locator("#sakura-daily b")).to_have_count(0)
        expect(page.locator("#sakura-daily")).to_contain_text("移出零价清单 A/B")
        page.locator("#sakura-daily summary").click()
        expect(page.locator("#sakura-daily details")).to_contain_text("Qwen/Qwen3-8B")
        expect(page.locator("#sakura-models")).not_to_contain_text("FREE_MODEL")
        expect(page.locator("#sakura-models")).to_contain_text("近 60 秒 2 / 15")
        expect(page.locator("#sakura-models")).not_to_contain_text("undefined")
        expect(page.locator("#sakura-models")).to_contain_text("逻辑推理")
        expect(page.locator("#sakura-models")).to_contain_text("近 24 小时 9 / 400")
        expect(page.locator("#sakura-models")).to_contain_text("资料重排")
        expect(page.locator("#sakura-mode option[value=sfDraw]")).to_have_count(0)
        expect(page.locator("#sakura-mode option[value=sfZ1]")).to_contain_text("GLM-Z1-9B-0414")
        expect(page.locator("#sakura-mode option[value=auto]")).to_contain_text("自动路由")
        expect(page.locator("#sakura-route-chat option[value=zai]")).to_contain_text("推理")
        page.locator("#sakura-mode").select_option("rules")
        expect(page.locator("#sakura-route-chat")).to_be_enabled()
        page.locator("#sakura-mode").select_option("auto")
        expect(page.locator("#sakura-route-review option[value=zai]")).to_have_count(0)
        page.locator("#sakura-route-chat").select_option("zai")
        page.locator("#sakura-save").click()
        expect(page.locator("#sakura-routes")).to_contain_text("Z.ai · GLM-4.7-Flash → Cloudflare")
        expect(page.locator("#sakura-route-chat")).to_have_value("zai")
        page.locator("#sakura-mode").select_option("zai")
        expect(page.locator("#sakura-route-chat")).to_be_disabled()
        page.locator("#sakura-save").click()
        expect(page.locator("#sakura-health")).to_contain_text("Z.ai")
        expect(page.locator("#sakura-models")).to_contain_text("SAKURA_ZHIPU_FREE_KEY")
        page.locator("#sakura-probe").select_option("zai")
        page.locator("#sakura-test input").fill("孔乙己是谁写的？")
        page.locator("#sakura-test button").click()
        expect(page.locator("#sakura-result")).to_contain_text("手动指定 · 资料检索 · Z.ai · GLM-4.7-Flash · 鲁迅。")
        expect(page.locator("#sakura-models")).to_contain_text("1 / 30")
        self.assertLessEqual(page.evaluate("document.body.scrollWidth"), 390)

    def test_sakura_admin_draft_never_sends_itself(self):
        page, writes = self.page, []
        def respond(r):
            path = r.request.url.split("/api/community/")[1]
            if path == "session":
                return r.fulfill(json={"member":1,"name":"Admin","moderator":1,"delegated":1})
            if path == "assistant":
                if r.request.method == "GET":
                    return r.fulfill(json={"available":True})
                data = r.request.post_data_json
                self.assertEqual(set(data), {"id","revision","mode","lang"})
                self.assertEqual(data["id"], 123)
                return r.fulfill(json={"available":True, "provider":"gemma", "role":data["mode"], "suggestion":"检查广告" if data["mode"]=="review" else "请说明版本。"})
            if r.request.method == "POST":
                writes.append(path)
            return r.fulfill(json={"items":[{"id":123,"revision":1,"body":"请帮忙","created":1,"author_id":9,
                                                   "name":"Reader","moderator":0}]})
        page.route("**/api/community/**", respond)
        page.goto(self.base + "/zh/blog/field-notes-java-api/#community")
        panel = page.locator(".sakura-staff").first
        panel.locator("summary").click()
        panel.get_by_text("审核建议").click()
        expect(panel).to_contain_text("检查广告")
        panel.get_by_text("拟写回复").click()
        expect(panel.locator("textarea")).to_have_value("请说明版本。")
        expect(panel).to_contain_text("回复草稿 · Cloudflare · Gemma 4 26B")
        panel.locator("textarea").fill("可否提供浏览器版本？")
        panel.get_by_text("填入回复框").click()
        expect(page.locator('[data-community-compose] textarea')).to_have_value("可否提供浏览器版本？")
        self.assertFalse([s for s in writes if s.startswith(("posts/", "entry/"))])

    def test_optional_answers(self):
        page = self.page
        sent = []
        available = [True]

        def api(route):
            if not available[0]:
                return route.abort()
            if route.request.method == "GET":
                self.assertNotIn("?", route.request.url)
                self.assertNotIn("referer", route.request.headers)
                return route.fulfill(json={"available": True})
            sent.append(route.request.post_data_json)
            route.fulfill(json={"available": True, "answer": "朱自清。<b>原文</b>", "sources": [
                {"title": "背影", "url": "https://objectnotfound.top/zh/reading/20-fathers-back/",
                 "publisher": "Sakura", "date": ""},
                {"title": "bad", "url": "javascript:alert(1)", "publisher": "invalid", "date": ""}]})

        page.route("**/api/community/session", lambda r: r.fulfill(json={"member":1, "name":"Invited", "invited":1}))
        page.route("**/api/community/assistant", api)
        page.goto(self.base + "/zh/")
        field = page.locator("#library-search")
        box = page.locator("[data-assistant]")
        expect(box).to_be_hidden()
        expect(page.locator("[data-sakura-intro]")).to_be_visible()
        field.fill("背影的作者是谁")
        expect(page.locator("[data-sakura-intro]")).to_be_hidden()
        expect(box).to_be_visible()
        self.assertEqual(sent, [])
        box.locator("button").click()
        expect(box.locator("p")).to_have_text("朱自清。<b>原文</b>")
        expect(box.locator("b")).to_have_count(0)
        expect(box.locator("a")).to_have_count(1)
        self.assertEqual(sent, [{"lang": "zh", "question": "背影的作者是谁"}])
        field.fill("Java")
        expect(box.locator("a")).to_have_count(0)
        available[0] = False
        box.locator("button").click()
        expect(box).to_be_hidden()
        expect(page.locator("#library-results ul a").first).to_be_visible()
        page.reload()
        expect(page.locator("#library-results ul a").first).to_be_visible()
        expect(box).to_be_hidden()

    def test_reader(self):
        page = self.page
        slug = "/blog/java-mcp-skills-introduction/"
        page.goto(self.base + "/zh" + slug)
        page.locator(".type-size").click()
        expect(page.locator(".type-size")).to_have_attribute("aria-pressed", "true")
        page.get_by_role("button", name="暂停计时").click()
        expect(page.get_by_role("button", name="恢复计时")).to_be_visible()
        page.get_by_role("button", name="收藏文章", exact=True).click()
        expect(page.get_by_role("button", name="已收藏", exact=True)).to_be_visible()
        page.context.grant_permissions(["clipboard-read", "clipboard-write"])
        page.locator(".copy-code").first.click()
        expect(page.locator(".copy-code").first).to_have_text("已复制")
        self.assertIn("SHIPPED", page.evaluate("navigator.clipboard.readText()"))
        page.locator(".post-mobile-toc summary").click()
        page.locator(".post-mobile-toc .toc a").nth(1).click()
        page.wait_for_function("() => document.querySelectorAll('.prose h2')[1].getBoundingClientRect().top <= 130")
        page.locator(".lang-switch").click()
        expect(page).to_have_url(re.compile(r"/blog/java-mcp-skills-introduction/#"))
        expect(page.locator("html")).to_have_attribute("lang", "en")
        expect(page.locator(".type-size")).to_have_attribute("aria-pressed", "true")
        expect(page.get_by_role("button", name="Resume timer")).to_be_visible()
        expect(page.get_by_role("button", name="Saved", exact=True)).to_be_visible()
        self.assertEqual(page.evaluate("location.hash.slice(1)"), page.locator(".prose h2").nth(1).get_attribute("id"))
        page.locator(".header-home").click()
        expect(page.locator(".reader-grid")).to_be_visible()
        page.locator(".front-search a").click()
        expect(page.locator(".reader-account li a").first).to_have_attribute("href", slug)

    def test_explainer_labs(self):
        page = self.page
        # Each fixture exercises a change, then verifies that Reset restores the worked example.
        cases = [
            ("bandwidth-and-latency", 0, 100, "240.0 ms", "48.0 ms"),
            ("pixels-and-photo-size", 0, 50, "4000 × 3000", "2000 × 1500"),
            ("gps-four-satellites", 1, 40, "300 m", "280 m"),
            ("why-wheels-turn-backwards", 1, 60, "1", "23"),
            ("qr-error-correction", 0, 6, "148 px", "196 px"),
            ("rare-events-false-alarms", 0, 10000, "9.02%", "91.67%"),
        ]
        for prefix in ("/zh", ""):
            for slug, index, value, start, end in cases:
                with self.subTest(slug=slug, prefix=prefix):
                    page.goto(f"{self.base}{prefix}/blog/{slug}/")
                    panel = page.locator("[data-lab]")
                    expect(panel).to_be_visible()
                    result = panel.locator("output")
                    expect(result).to_contain_text(start)
                    control = panel.locator("input").nth(index)
                    control.fill(str(value))
                    expect(result).to_contain_text(end)
                    panel.get_by_role("button").click()
                    expect(result).to_contain_text(start)
                    if slug == "why-wheels-turn-backwards":
                        control.fill("46")
                        expect(result).to_contain_text("半圈" if prefix else "Half a turn")
                    self.assertTrue(page.evaluate("document.documentElement.scrollWidth <= innerWidth"))

    def test_long_read_topics(self):
        for prefix, topics in [("/zh", ("科普", "技术长文")), ("", ("Explainers", "Deep dives"))]:
            self.page.goto(f"{self.base}{prefix}/blog/")
            for topic, slug in zip(topics, ("gps-four-satellites", "sqlite-seek-pagination")):
                button = self.page.locator(f'[data-article-topic="{topic}"]')
                expect(button).to_be_visible()
                button.click()
                self.page.reload()
                expect(button).to_have_attribute("aria-pressed", "true")
                target = self.page.locator(f'[data-article-grid] a[href$="/{slug}/"]')
                count = self.page.locator("[data-article-count]")
                expect(count).to_contain_text("已显示" if prefix else "Showing")
                more = self.page.locator("[data-article-more]")
                cards = self.page.locator("[data-article-grid] .post-card-link")
                while not target.count() and more.is_visible():
                    previous = cards.count()
                    more.click()
                    expect(cards.nth(previous)).to_be_visible()
                expect(target).to_be_visible()

    def test_directory(self):
        page = self.page
        page.goto(self.base + "/zh/blog/")
        cards = page.locator("[data-article-grid] .post-card-link")
        expect(cards).to_have_count(24)
        page.locator("[data-article-more]").click()
        expect(cards).to_have_count(48)
        kind = page.locator("[data-article-kind]")
        kind.select_option("experiment")
        expect(cards).to_have_count(24)
        expect(cards.first).to_contain_text("实验记录")
        page.reload()
        expect(kind).to_have_value("experiment")
        kind.select_option("tutorial")
        expect(cards.first).not_to_contain_text("实验记录")
        kind.select_option("all")
        page.locator('[data-article-topic="Java"]').click()
        page.locator("[data-article-search]").fill("8 MiB")
        expect(cards.filter(has_text="压缩包")).to_have_count(1)
        page.locator(".site-search-link").click()
        expect(page.locator("#library-search")).to_be_focused()

    def test_discussion_quote_sources(self):
        page = self.page
        for prefix, width in [('/zh', 360), ('', 1280)]:
            page.set_viewport_size({'width': width, 'height': 840})
            for path, sources in [
                ('/reading/13-shouzhudaitu/', ['#reading-text p', '#reading-reflection p', '#reader-question-title']),
                ('/blog/ai-prompt-acceptance/', ['article .prose p']),
            ]:
                page.goto(self.base + prefix + path)
                trigger = page.locator('[data-prepare]')
                draft = page.locator('.question-draft textarea')
                for selector in sources + ['article h1']:
                    text = page.locator(selector).first.evaluate("""node => {
                        const selection = getSelection();
                        selection.selectAllChildren(node);
                        return selection.toString().trim().slice(0, 350);
                    }""")
                    self.assertTrue(text)
                    trigger.click()
                    expect(draft).to_be_visible()
                    if selector == 'article h1':
                        self.assertNotIn('\n> ', draft.input_value())
                    else:
                        self.assertIn('\n> ' + text.replace('\n', '\n> '), draft.input_value())
                    page.keyboard.press('Escape')
                    expect(draft).not_to_be_visible()

    def test_reading_room_and_fallback(self):
        page = self.page
        page.goto(self.base + "/zh/reading/13-shouzhudaitu/")
        expect(page.locator("#reading-reflection")).to_contain_text("读后有感")
        expect(page.locator("#reading-question")).to_contain_text("思考")
        page.locator(".type-size").click()
        page.locator(".lang-switch").click()
        expect(page.locator("html")).to_have_attribute("lang", "en")
        expect(page.locator(".type-size")).to_have_attribute("aria-pressed", "true")
        page.goto(self.base + "/404.html")
        page.locator(".lang-switch").click()
        expect(page).to_have_url(self.base + "/zh/")

    def test_reading_settings_and_integrated_guides(self):
        page = self.page
        page.goto(self.base + "/zh/reading/shelf/essays/")
        titles = page.locator(".catalogue-list li a")
        expect(titles.filter(has_text="匆匆")).to_contain_text("阅读全文")
        expect(titles.filter(has_text="卖瓜的人")).to_contain_text("查看导读")
        page.goto(self.base + "/zh/reading/231-kong-yiji/")
        expect(page.locator("h1")).to_have_text("孔乙己")
        page.locator("[data-reader-settings] summary").click()
        page.locator("#reader-size").select_option("extra-large")
        page.locator("#reader-spacing").select_option("relaxed")
        page.keyboard.press("Escape")
        expect(page.locator("#reader-size")).to_be_hidden()
        page.locator(".lang-switch").click()
        expect(page.locator("h1")).to_have_text("Kong Yiji")
        expect(page.locator("[data-reader]")).to_have_attribute("data-text-size", "extra-large")
        expect(page.locator("[data-reader]")).to_have_attribute("data-line-spacing", "relaxed")
        page.locator(".reading-outline-mobile summary").click()
        page.locator(".reading-outline-mobile a[href='#reading-sources']").click()
        expect(page.locator("#reading-sources p").first).to_be_visible()
        expect(page.locator(".reading-outline-mobile ol")).to_be_hidden()
        expect(page.locator("[data-reader-progress-text]")).to_have_text("100%")
        self.assertEqual(page.locator(".reading-progress span").evaluate("el => el.style.transform"), "scaleX(1)")
        page.locator(".reading-returns a").first.click()
        expect(page).to_have_url(self.base + "/reading/shelf/short-fiction/")

    def test_contact_and_corrections_without_a_session(self):
        page = self.page
        for prefix in ('', '/zh'):
            page.goto(self.base + prefix + '/about/')
            page.locator('.page-head a[href="#editorial"]').click()
            expect(page.locator('#editorial')).to_be_in_viewport()
            page.locator('.site-footer a[href$="/contact/"]').click()
            expect(page).to_have_url(self.base + prefix + '/contact/')
            expect(page.locator('main a[href^="mailto:"]')).to_have_count(5)
            page.evaluate("Object.defineProperty(navigator, 'clipboard', {value: {writeText: async t => window.copied=t}})")
            page.locator('[data-copy-email]').click()
            self.assertEqual(page.evaluate('window.copied'), page.locator('.address a').inner_text())
            self.assertEqual(page.evaluate('document.documentElement.scrollWidth - innerWidth'), 0)
            page.locator('.lang-switch').click()
            expect(page).to_have_url(self.base + ('' if prefix else '/zh') + '/contact/')

    def test_tool_directory_search_and_favourites(self):
        page = self.page
        page.goto(self.base + "/zh/tool/")
        page.locator("#tool-search-input").fill("JSON")
        expect(page.locator("[data-tool-card]:visible").first).to_contain_text("JSON")
        page.locator("[data-tool-card]:visible [data-favorite-button]").first.click()
        page.reload()
        expect(page.locator("[data-tool-card]:visible [data-favorite-button]").first).to_have_attribute("aria-pressed", "true")
        page.locator("#tool-search-input").fill("zz-no-such-tool")
        expect(page.locator("#empty-tools")).to_be_visible()

    def test_bilingual_tools_and_regex_worker(self):
        page = self.page
        for prefix in ("", "/zh"):
            zh = bool(prefix)
            page.goto(self.base + prefix + "/tool/json/")
            page.locator("#json-input").fill('{"b":2,"a":1}')
            page.locator("#sort-json").click()
            expect(page.locator("#json-status")).to_contain_text("JSON")
            self.assertLess(page.locator("#json-output").input_value().index('"a"'),
                            page.locator("#json-output").input_value().index('"b"'))
            page.goto(self.base + prefix + "/tool/cron/")
            page.locator("#cron-input").fill("61 * * * *")
            page.locator("#parse-cron").click()
            expect(page.locator("#cron-error")).to_contain_text("分钟" if zh else "Minute")
            page.goto(self.base + prefix + "/tool/jwt/")
            page.locator("#jwt-input").fill("invalid")
            page.locator("#decode-jwt").click()
            expect(page.locator("#jwt-status")).to_contain_text("JWT")
            page.goto(self.base + prefix + "/tool/lab/#regex")
            page.locator("#regex-pattern").fill("a")
            page.locator("#regex-flags").fill("g")
            page.locator("#regex-input").fill("banana")
            page.locator("#run-regex").click()
            expect(page.locator("#regex-summary")).to_contain_text("3 个匹配" if zh else "3 matches")
            page.locator("#regex-pattern").fill("(")
            page.locator("#run-regex").click()
            expect(page.locator("#regex-status")).to_contain_text("表达式错误" if zh else "Pattern error")
            page.locator(".lang-switch").click()
            page.locator("#guard-proceed").click()
            expect(page).to_have_url(self.base + ("" if zh else "/zh") + "/tool/lab/#regex")
            expect(page.locator("#regex-pattern")).to_be_visible()
            expect(page.locator("#tab-regex")).to_be_in_viewport()

    def test_bilingual_arcade(self):
        page = self.page
        for prefix in ("", "/zh"):
            page.goto(self.base + prefix + "/play/")
            games = page.locator(".tile-link")
            expect(games).to_have_count(32)
            paths = games.evaluate_all("nodes => nodes.map(a => a.pathname)")
            self.assertEqual(len(set(paths)), 32)
            for path in paths:
                with self.subTest(path=path):
                    self.assertTrue(path.startswith(prefix + "/play/"))
                    page.goto(self.base + path)
                    expect(page.locator("html")).to_have_attribute("lang", "zh-CN" if prefix else "en")
                    if path.endswith("/2048/"):
                        page.locator("#new-game").click()
                        expect(page.locator("#game-status")).to_contain_text("棋盘" if prefix else "board")
                    elif path.endswith("/minesweeper/"):
                        page.locator("#flag-mode").click()
                        expect(page.locator("#flag-mode")).to_contain_text("开" if prefix else "on")
                    else:
                        page.locator("#game-start").click()
                        expect(page.locator("#game-stage > *").first).to_be_attached()
                        expect(page.locator("#game-status")).not_to_contain_text("启动失败" if prefix else "Could not start")
                    if not prefix:
                        self.assertNotRegex(page.locator("main").inner_text(), r"[\u3400-\u9fff]")
                    self.assertLessEqual(page.evaluate("document.documentElement.scrollWidth - innerWidth"), 1)

    def test_lowercase_byline(self):
        for path in ["/tool/", "/zh/privacy/", "/privacy/"]:
            with self.subTest(path=path):
                self.page.goto(self.base + path)
                expect(self.page.locator('meta[name="author"]')).to_have_attribute("content", "objectnotfound")
                expect(self.page.locator(".eyebrow").first).to_have_css("text-transform", "none")
                self.assertIn("objectnotfound", self.page.locator(".eyebrow").first.inner_text())

    def test_privacy_choices(self):
        page = self.page
        page.goto(self.base + "/zh/privacy/")
        page.on("dialog", lambda dialog: dialog.accept())
        page.evaluate("""() => {
          localStorage.setItem('community-draft:forum:1','private')
          localStorage.setItem('unrelated','keep')
        }""")
        for key in ["time", "drafts"]:
            setting = page.locator(f'[data-setting="{key}"]')
            expect(setting).to_have_attribute("aria-pressed", "true")
            setting.click()
            expect(setting).to_have_attribute("aria-pressed", "false")
        page.reload()
        for key in ["time", "drafts"]:
            expect(page.locator(f'[data-setting="{key}"]')).to_have_attribute("aria-pressed", "false")
        page.locator('[data-erase="drafts"]').click()
        expect(page.locator('[data-storage-status]')).to_contain_text("已清除")
        self.assertIsNone(page.evaluate("localStorage.getItem('community-draft:forum:1')"))
        self.assertEqual(page.evaluate("localStorage.getItem('unrelated')"), "keep")

    def test_cost_calculator_and_sources(self):
        page = self.page
        ads = []
        page.on("request", lambda req: ads.append(req.url) if re.search("doubleclick|googlesyndication", req.url) else None)
        page.goto(self.base + "/zh/labs/ai-catalog/?case=ai-catalog-2026-02-alibaba-qvq-max")
        form = page.locator("[data-cost]")
        expect(form.locator("output")).to_have_text("≈ USD 0.0146304")
        form.locator("input").last.fill("100")
        expect(form.locator("output")).to_have_text("≈ USD 1.46304")
        form.locator("input").first.fill("-10")
        expect(form.locator("output")).to_have_text("请检查数量")
        form.locator("button").click()
        expect(form.locator("output")).to_have_text("≈ USD 0.0146304")
        expect(page.locator('meta[name="robots"]')).to_have_attribute('content', 'noindex, follow')
        page.locator('.case-top a[href="/zh/blog/field-notes-ai-catalog/"]').click()
        expect(page.locator('meta[name="robots"]')).to_have_attribute('content', 'index, follow')
        expect(page.locator('.post-credit a')).to_have_text('objectnotfound')
        page.goto(self.base + "/zh/reading/05-watermelon-seller/")
        page.locator(".source-note summary").click()
        expect(page.locator(".source-note")).to_contain_text("作品导读")
        expect(page.locator(".source-note")).to_contain_text("objectnotfound")
        expect(page.locator(".source-note a[href^='mailto:']")).to_be_visible()
        self.assertFalse(ads)

    def test_directory_styles_under_deployed_policy(self):
        for path in ["/tool/", "/play/", "/zh/tool/", "/zh/play/"]:
            with self.subTest(path=path):
                response = self.page.goto(self.base + path)
                policy = response.headers['content-security-policy']
                self.assertIn("style-src 'self' 'sha256-", policy)
                self.assertNotIn("'unsafe-inline'", policy)
                self.assertTrue(self.page.evaluate("Array.from(document.querySelectorAll('style')).length === 1 && document.querySelector('style').sheet?.cssRules.length > 0"))
                self.assertTrue(self.page.evaluate("document.documentElement.scrollWidth <= innerWidth"))

    def test_choose_compare_and_switch_samples(self):
        page = self.page
        for family in ["java-api", "java-xquery", "java-prob", "ai-wheel", "ai-onnx", "ai-catalog"]:
            with self.subTest(family=family):
                page.goto(self.base + "/zh/labs/" + family + "/")
                expect(page.locator("[data-results] section")).to_have_count(1)
                page.locator("[data-story] a").click()
                expect(page.locator("[data-results] section")).to_have_count(2)
                self.assertTrue(page.evaluate("document.documentElement.scrollWidth <= innerWidth"))
                if family == "ai-catalog":
                    page.locator("[data-cost] input").last.fill("1000")
                    expect(page.locator("[data-cost] output")).to_contain_text("4.8768")
                page.locator("[data-query]").fill("none-404-missing-case")
                expect(page.locator("[data-picks] .lab-row")).to_have_count(0)
                page.locator("[data-clear]").click()
                expect(page.locator("[data-picks] .lab-row")).to_have_count(6)
        page.goto(self.base + "/zh/labs/java-api/?case=java-api-stringutils-isempty")
        for lang in ["zh","en"]:
            expect(page.locator("[data-reader-panel]")).to_have_attribute("data-article","blog:java-api-stringutils-isempty")
            expect(page.locator("[data-community]")).to_have_attribute("data-thread","blog:java-api-stringutils-isempty")
            expect(page.locator("[data-results] h3")).to_contain_text("isEmpty")
            if lang == "zh":
                page.locator(".lang-switch").click()
                page.wait_for_url("**/labs/java-api/?case=java-api-stringutils-isempty*")
                expect(page.locator("html")).to_have_attribute("lang","en")
        page.goto(self.base + "/zh/ai/month/2026-11/")
        page.locator('a[href*="/labs/ai-wheel/?month=2026-11"]').click()
        expect(page.locator("[data-month]")).to_have_value("2026-11")
        for row in page.locator("[data-picks] small").all_inner_texts():
            self.assertIn("2026-11-",row)

    def test_report_and_review(self):
        page = self.page
        sent = []
        member = dict(name="Reader", member=9, moderator=0)
        entry = dict(id=72, body="Public comment", revision=3, name="Guest", author_id=5,
                     created=1770000000, thread="blog:field-notes-java-api")

        def respond(route):
            path = route.request.url.split("/api/community/")[1]
            if path == "session":
                return route.fulfill(json=member)
            if path.startswith("entry/"):
                sent.append((path, route.request.post_data_json))
                return route.fulfill(json={"ok": True})
            if path.startswith("posts/"):
                return route.fulfill(json={"items": [entry]})
            if path.startswith("moderation?reports=1") and len(sent) == 1:
                row = dict(entry, reasons="rights", through=11, first_revision=2)
                return route.fulfill(json={"items": [row]})
            return route.fulfill(json={"items": []})

        page.route("**/api/community/**", respond)
        page.goto(self.base + "/zh/blog/field-notes-java-api/#community")
        page.locator(".report-tools summary").click()
        page.locator(".report-tools select").select_option("rights")
        page.locator(".report-tools button").click()
        expect(page.locator(".report-tools [role=status]")).to_contain_text("已通知站长")
        self.assertEqual(sent, [("entry/report", {"id": 72, "revision": 3, "reason": "rights"})])
        member.update(name="Owner", member=1, moderator=2)
        page.goto(self.base + "/zh/forum/#moderation")
        page.locator("[data-community-reports]").click()
        expect(page.locator(".reported-reasons")).to_contain_text("侵权")
        expect(page.locator(".reported-reasons")).to_contain_text("修改")
        page.locator(".reported-reasons button").click()
        expect(page.locator("[data-community-review-status]")).to_contain_text("没有待处理")
        self.assertEqual(sent[-1], ("entry/resolve", {"id": 72, "revision": 3, "through": 11}))

    def test_forum_selections_share_article_threads(self):
        page = self.page
        def mock(route):
            endpoint = unquote(route.request.url.split("/api/community/")[1])
            if endpoint == "session":
                return route.fulfill(json={"name": None})
            if endpoint.startswith("posts/"):
                entry = dict(id=4, revision=1, author_id=7, name="Reader", body=endpoint, created=1700000000)
                return route.fulfill(json={"items": [entry], "before": None})
            route.abort()

        page.route("**/api/community/**", mock)
        page.goto(self.base + "/zh/forum/")
        cards = page.locator("[data-pick]")
        boards = page.locator("[data-forum-board]").evaluate_all("a => a.map(x => x.dataset.forumBoard).filter(Boolean)")
        featured = page.locator("[data-pick]:visible").evaluate_all("a => a.map(x => x.dataset.board)")
        self.assertCountEqual(featured, boards)
        more = page.locator("[data-forum-next]")
        previous = len(featured)
        while more.is_visible():
            more.click()
            count = page.locator("[data-pick]:visible").count()
            self.assertTrue(previous < count <= previous + 5)
            previous = count
        expect(page.locator("[data-pick]:visible")).to_have_count(cards.count())
        threads = cards.evaluate_all("a => a.map(x => x.dataset.pickThread)")
        self.assertEqual(len(threads), len(set(threads)))
        for card in cards.all():
            section, slug = card.get_attribute("data-pick-thread").split(":", 1)
            source = card.locator("[data-pick-source]")
            self.assertIn("/zh/" + section + "/", source.get_attribute("href"))
            self.assertIn(slug, source.get_attribute("href"))
            self.assertRegex(source.inner_text(), r"读《.+》")
        page.locator('[data-forum-board="essays"]').click()
        expect(page.locator('[data-forum-board="essays"]')).to_have_attribute("aria-current", "page")
        expect(page.locator('[data-pick]:visible:not([data-board="essays"])')).to_have_count(0)
        card = page.locator('[data-pick][data-board="essays"]').first
        thread = card.get_attribute("data-pick-thread")
        self.assertTrue(thread.startswith("reading:"))
        card.locator(".discuss-link").click()
        expect(page.locator("[data-community-list]")).to_contain_text("posts/" + thread)
        page.locator("a[data-language-switch]:visible").first.click()
        expect(page.locator("html")).to_have_attribute("lang", "en")
        expect(page.locator("[data-community-list]")).to_contain_text("posts/" + thread)
        source = page.locator("[data-community-topic] [data-pick-source]")
        self.assertRegex(source.inner_text(), r"Read “.+”")
        self.assertTrue(source.get_attribute("href").startswith("/reading/"))
        source.click()
        expect(page.locator("[data-community]")).to_have_attribute("data-thread", thread)

    def test_forum_pick_dates_follow_the_linked_edition(self):
        page = self.page
        dist = Path(__file__).resolve().parents[1] / "dist"
        for prefix in ("/zh", ""):
            page.goto(self.base + prefix + "/forum/")
            cards = page.locator("[data-pick]")
            dates = cards.evaluate_all("""rows => rows.map(row => [
                row.querySelector('[data-pick-source]').pathname,
                row.querySelector('[data-pick-date]').textContent,
                row.querySelector('time')?.dateTime
            ])""")
            self.assertGreater(len(dates), 0)
            for path, label, stamp in dates:
                source = (dist / path.lstrip("/") / "index.html").read_text(encoding="utf-8")
                if "/blog/" in path:
                    published = re.search(r'"datePublished"\s*:\s*"(\d{4}-\d\d-\d\d)', source)
                    self.assertIsNotNone(published, path)
                    self.assertEqual(stamp, published[1], path)
                    self.assertIn(stamp, label)
                else:
                    original = label.removeprefix("原作 ").removeprefix("Original work ")
                    self.assertTrue((stamp or original) in source, path)
            period = cards.and_(page.locator('[data-pick="25-planting-pears"]'))
            self.assertEqual(period.locator("time").count(), 0)
            self.assertIn("清代" if prefix else "Qing dynasty", period.locator("[data-pick-date]").text_content())

    def test_forum_reply_reuses_receipt_across_languages(self):
        page = self.page
        member = dict(member=7, name="Reader")
        parent = dict(id=31, revision=0, author_id=8, name="Beta", body="One example", created=1700000000)
        submissions = []

        def mock(route):
            name = unquote(route.request.url.split("/api/community/")[1])
            if name == "session":
                return route.fulfill(json=member)
            if name.startswith("posts/"):
                if route.request.method == "POST":
                    submissions.append(route.request.post_data_json)
                    if len(submissions) == 1:
                        return route.abort()
                    return route.fulfill(json={"published": True, "id": 32})
                return route.fulfill(json={"items": [parent], "before": None, "focus": parent})
            route.abort()

        page.route("**/api/community/**", mock)
        page.goto(self.base + "/zh/forum/?board=essays&discuss=20-fathers-back#community")
        page.locator("[data-reply-to]").click()
        box = page.locator("[data-community-compose] textarea")
        box.fill("可以举个例子吗？")
        page.locator("a[data-language-switch]:visible").first.click()
        expect(page.locator("[data-community-reply]")).to_contain_text("Beta #31")
        expect(box).to_have_value("可以举个例子吗？")
        send = page.locator("[data-community-compose] [type=submit]")
        send.click()
        expect(page.locator("[data-community-draft-status]")).to_contain_text("No receipt")
        page.reload()
        expect(box).to_have_value("可以举个例子吗？")
        send.click()
        expect(box).to_have_value("")
        self.assertEqual([d["parent"] for d in submissions], [31, 31])
        self.assertEqual(submissions[0]["submission"], submissions[1]["submission"])

    def test_forum_tabs_keep_distinct_versions(self):
        context = self.browser.new_context(viewport={"width": 390, "height": 844}, reduced_motion="reduce")
        self.addCleanup(context.close)
        page = context.new_page()
        path = self.base + "/zh/forum/?board=essays&discuss=20-fathers-back#community"

        def mock(route):
            if route.request.url.endswith("/session"):
                return route.fulfill(json={"member": 7, "name": "Reader"})
            if route.request.method == "POST":
                return route.fulfill(json={"published": True, "id": 17, "key": "reading:20-fathers-back"})
            return route.fulfill(json={"items": [], "before": None})

        second = context.new_page()
        selector = "[data-community-compose] textarea"
        for tab in (page, second):
            tab.route("**/api/community/**", mock)
            tab.goto(path)
            expect(tab.locator("[data-community-compose] [type=submit]")).to_be_enabled()
        page.locator(selector).fill("first tab")
        second.locator(selector).fill("second tab")
        page.locator("[data-community-compose] [type=submit]").click()
        expect(page.locator(selector)).to_have_value("")
        second.reload()
        expect(second.locator(selector)).to_have_value("second tab")
        second.evaluate("""() => {
          const original = Storage.prototype.setItem;
          Storage.prototype.setItem = function(k,v) {
            if(k.startsWith('community-draft:')) throw new DOMException('Full','QuotaExceededError');
            return original.call(this,k,v);
          };
        }""")
        second.locator(selector).fill("temporary")
        expect(second.locator("[data-community-draft-status]")).to_contain_text("未能保存")
        expect(second.locator("[data-community-copy-draft]")).to_be_visible()

    def test_forum_mobile_transfer_and_invalid_link(self):
        page = self.page
        page.set_viewport_size({"width": 568, "height": 320})
        page.route("**/api/community/**", lambda route: route.fulfill(json={"name": None, "items": []}))
        page.goto(self.base + "/zh/forum/?board=chinese-fables")
        expect(page.locator("[data-forum-search]")).to_be_visible()
        page.locator("[data-prepare]").click()
        box = page.locator("dialog[open] textarea")
        expect(box).to_have_value(re.compile("结局"))
        box.fill("农夫第二天还会去吗？")
        use = page.locator("dialog[open] a")
        expect(use).to_be_in_viewport(ratio=1)
        use.click()
        expect(page.locator("[data-community-compose] textarea")).to_have_value("农夫第二天还会去吗？")
        page.once("dialog", lambda d: d.accept())
        page.goto(self.base + "/forum/?board=essays&discuss=missing#community")
        expect(page.locator("[data-community-status]")).to_contain_text("unavailable")
        expect(page.locator("[data-community-compose]")).to_be_hidden()

    def test_forum_cross_language_search_and_counts_failure(self):
        page = self.page
        page.set_viewport_size({"width":320, "height":568})
        state = {"offline":True}

        def handle(route):
            name = route.request.url.split("/api/community/")[1]
            if name.startswith("topics?threads="):
                if state["offline"]:
                    return route.abort()
                return route.fulfill(json={"counts":{}, "matches":{}})
            return route.fulfill(json={"name":None, "items":[], "before":None})

        page.route("**/api/community/**", handle)
        page.goto(self.base + "/zh/forum/?board=essays&view=waiting")
        retry = page.locator("[data-forum-retry]")
        expect(retry).to_be_visible()
        expect(page.locator("[data-pick-status]")).to_be_hidden()
        state["offline"] = False
        retry.click()
        expect(retry).to_be_hidden()
        expect(page.locator("option[value=solved]")).to_have_count(0)
        page.locator("[data-forum-search] [type=search]").fill("长椅左边第三块砖")
        expect(page.locator("[data-pick]:visible")).to_have_count(1)
        page.locator("a[data-language-switch]:visible").first.click()
        expect(page.locator("[data-language-hit]:visible")).to_have_count(1)
        page.locator("[data-forum-post]").click()
        expect(page.locator("[data-community-conditions]")).to_be_in_viewport()

    def test_forum_shared_comment_preserves_only_the_resolved_article(self):
        page = self.page
        note = dict(id=12, revision=0, author_id=3, name="Reader", body="Earlier example", created=1700000000)

        def serve(route):
            if "/posts/" in route.request.url:
                return route.fulfill(json={"items":[note], "before":None, "focus":note, "latest":12})
            return route.fulfill(json={"name":None})

        page.route("**/api/community/**", serve)
        for lang in ("/zh",""):
            url = self.base + lang + "/blog/java-workshop-money-scale/?from=java-extract-cents"
            page.goto(url + "&q=private&section=secret&at=old&post=12#community")
            link = page.locator(".post-anchor")
            expect(link).to_have_attribute("href", url + "&post=12#community")
            page.goto(link.get_attribute("href"))
            expect(page.locator("[data-thread]")).to_have_attribute("data-thread", "blog:java-extract-cents")
            expect(page.locator(".focused-message")).to_contain_text("Earlier example")

    def test_forum_share_and_parent_recheck(self):
        page = self.page
        parent = dict(id=11, revision=0, author_id=3, name="Author", body="Keep", created=1700000000)
        sent = []

        def handle(route):
            name = route.request.url.split("/api/community/")[1]
            if name == "session":
                return route.fulfill(json={"name":"Reader", "member":4})
            if name.startswith("posts/"):
                if route.request.method == "POST":
                    sent.append(route.request.post_data_json)
                    if len(sent) == 1:
                        parent.update(revision=1, body="Remove")
                        return route.fulfill(status=409, json={"error":"parent_changed"})
                    return route.fulfill(json={"published":True, "id":12})
                return route.fulfill(json={"items":[parent], "focus":parent,"latest":11,"before":None})
            return route.fulfill(json={})

        page.route("**/api/community/**", handle)
        page.goto(self.base + "/forum/?board=essays&discuss=20-fathers-back&q=private&at=demo&shown=10#community")
        link = page.locator(".post-anchor")
        expect(link).to_have_attribute("href", self.base + "/forum/?board=essays&discuss=20-fathers-back&post=11#community")
        page.locator("[data-reply-to]").click()
        body = page.locator("[data-community-compose] textarea")
        send = page.locator("[data-community-compose] [type=submit]")
        body.fill("Agreed")
        send.click()
        expect(page.locator("[data-community-reply-name]")).to_contain_text("Remove")
        expect(send).to_be_disabled()
        expect(body).to_have_value("Agreed")
        page.locator("[data-community-reply-name] button").click()
        send.click()
        expect(body).to_have_value("")
        self.assertEqual([post["parent_revision"] for post in sent], [0,1])

    def test_forum_retry_preserves_inline_edit(self):
        page = self.page
        state = {"failed":False}
        item = dict(id=9, revision=0, author_id=8, name="Writer", body="Original", created=1700000000)

        def handle(route):
            name = route.request.url.split("/api/community/")[1]
            if name == "session":
                return route.fulfill(json={"name":"Writer", "member":8})
            if name.endswith("before=9"):
                if not state["failed"]:
                    state["failed"] = True
                    return route.abort()
                return route.fulfill(json={"items":[dict(item,id=8)], "before":None})
            return route.fulfill(json={"items":[item], "before":9,"latest":9})

        page.route("**/api/community/**", handle)
        page.goto(self.base + "/forum/?board=essays&discuss=20-fathers-back#community")
        page.locator("[data-edit-entry]").click()
        body = page.locator("[data-post-id='9'] textarea")
        body.fill("Unsubmitted edit")
        page.locator("[data-community-more]").click()
        page.locator("[data-community-retry]").click()
        expect(page.locator("[data-community-list] li")).to_have_count(2)
        expect(body).to_have_value("Unsubmitted edit")
        page.locator("[data-community-logout]").click()
        page.get_by_role("button", name="Keep editing", exact=True).click()
        expect(body).to_have_value("Unsubmitted edit")

    def test_forum_guest_merge_and_short_view(self):
        page = self.page
        page.route("**/api/community/**", lambda r:r.fulfill(json={"name":None, "items":[], "counts":{}}))
        page.set_viewport_size({"width":568, "height":320})
        page.goto(self.base + "/forum/?board=short-fiction#community")
        body = page.locator("[data-community-compose] textarea")
        body.fill("Original")
        page.locator("[data-prepare]").click()
        question = page.locator("dialog[open] textarea")
        self.assertEqual(question.evaluate("e=>e.scrollTop"), 0)
        question.fill("New question")
        page.locator("dialog[open] a").click()
        expect(page.locator("[data-existing]")).to_have_text("Original")
        page.locator("[data-append]").click()
        expect(body).to_have_value("Original\n\nNew question")
        self.assertNotIn("New question", page.evaluate("JSON.stringify([localStorage,sessionStorage])"))

    def test_forum_retry_author_and_expired_session(self):
        page = self.page
        state = {"offline":True, "expired":False, "posts":0}
        author = {"member":27, "name":"Reader", "moderator":0, "contributions":3}
        entry = dict(id=3, revision=1, author_id=27, name="Reader", body="Test message", created=1700000000)
        def mock(route):
            path = route.request.url.split("/api/community/")[1].split("?")[0]
            if path == "session":
                return route.fulfill(json={"name":None} if state["expired"] else author)
            if path == "login":
                state.update(expired=False)
                return route.fulfill(json=author)
            if path == "config":
                return route.fulfill(json={"emailRequired":False})
            if path == "assistant":
                return route.fulfill(status=503,json={"error":"offline"})
            if path.startswith("posts/"):
                if route.request.method == "POST":
                    state.update(expired=True,posts=state["posts"]+1)
                    return route.fulfill(status=401, json={"error":"login"})
                if state["offline"]:
                    return route.abort()
                return route.fulfill(json={"items":[entry], "before":None})
            route.abort()
        page.route("**/api/community/**",mock)
        page.goto(self.base + "/zh/forum/")
        page.locator("[data-forum-picks] h3 a").first.click()
        expect(page.locator("[data-community-retry]")).to_be_visible()
        state["offline"] = False
        page.click("[data-community-retry]")
        expect(page.locator(".community-entry-actions").first).to_be_visible()
        expect(page.locator("[data-community-list]")).to_contain_text("Test message")
        expect(page.locator("[data-community-moderation]")).to_be_hidden()
        page.locator("[data-community-compose] textarea").fill("Local test only")
        page.locator("[data-community-compose] [type=submit]").click()
        expect(page.locator("[data-community-login]")).to_be_visible()
        expect(page.locator("[data-community-compose] [type=submit]")).to_be_disabled()
        self.assertEqual(state["posts"], 1)
        author.update(moderator=2)
        login = page.locator('[data-community-login]')
        login.locator('[name=username]').fill('Reader')
        login.locator('[name=password]').fill(page.evaluate('crypto.randomUUID()'))
        login.locator('[type=submit]').click()
        expect(page.locator("[data-community-moderation]")).to_be_visible()
        expect(page.locator("[data-sakura-entry]").first).to_be_hidden()
        expect(page.locator("[data-community-compose] textarea")).to_have_value("Local test only")
        self.assertEqual(state["posts"], 1)

    def test_account_access_and_device_links(self):
        page = self.page
        who = {"name":None}
        def mock(route):
            path = route.request.url.split("/api/community/")[1].split("?")[0]
            if path == "session":
                return route.fulfill(json=who)
            if path == "config":
                return route.fulfill(json={"emailRequired":True})
            if path == "reader":
                return route.fulfill(json={"member":who.get("member",0),"items":[],"topics":[],"tracking":False,"epoch":0})
            route.abort()
        page.route("**/api/community/**", mock)
        for prefix in ["/zh", ""]:
            page.goto(self.base + prefix + "/account/?view=login#account")
            expect(page.locator("#recent")).to_be_attached()
            login = page.locator("[data-community-login]")
            expect(login).to_be_in_viewport()
            expect(login.locator("[name=username]")).to_be_in_viewport(ratio=1)
            expect(login.locator("[type=submit]")).to_be_in_viewport(ratio=1)
            page.locator("[data-community-register-tab]").click()
            expect(page.locator("[data-email-field]").first).to_be_visible()
            page.locator("[data-community-login-tab]").click()
            expect(page.locator("[data-community-login]")).to_be_visible()
            page.goto(self.base + prefix + "/account/#saved")
            expect(page.locator("#saved")).to_be_in_viewport()
            page.locator('.profile-links [href="#account"]').click()
            expect(login.locator("[name=username]")).to_be_in_viewport(ratio=1)
            expect(login.locator("[type=submit]")).to_be_in_viewport(ratio=1)
            page.locator('.profile-links [href="#recent"]').click()
            expect(page.locator("#recent")).to_be_in_viewport()
            page.goto(self.base + prefix + "/account/?view=register#account")
            expect(page.locator("[data-community-register] [name=username]")).to_be_in_viewport(ratio=1)
            page.locator('a[href$="/tool/?filter=favorites"]').click()
            expect(page.locator('[data-filter=favorites]')).to_have_attribute("aria-pressed","true")
        who.update(name="Reader",member=31,moderator=0,contributions=5)
        page.goto(self.base + "/zh/account/")
        expect(page.locator("[data-community-account]")).to_be_visible()
        expect(page.locator("[data-community-login]")).to_be_hidden()
        expect(page.locator("[data-admin-link]")).to_be_hidden()
        expect(page.locator("#reader")).to_contain_text("我的阅读")

    def test_desktop_resume_shortcuts(self):
        page = self.page
        page.set_viewport_size({"width":1440,"height":900})
        page.goto(self.base + "/zh/")
        page.evaluate("""() => {
          localStorage.setItem('sakura-toolbox-favorites',JSON.stringify(['json']))
          localStorage.setItem('sakura:code:v1:uptime:ts','// saved')
          localStorage.setItem('desk-last-draft',JSON.stringify({id:'uptime',mode:'ts',when:10}))
        }""")
        page.reload()
        recent = page.locator('[data-recent-list] a:visible')
        expect(recent).to_have_count(2)
        page.evaluate("document.dispatchEvent(new CustomEvent('desk-reading'))")
        expect(recent).to_have_count(2)
        expect(recent.nth(0)).to_have_attribute('href', '/zh/ai/lab/code/#uptime/ts')
        expect(recent.nth(1)).to_have_attribute('href', '/zh/tool/json/')

    def test_focus_and_resume(self):
        page = self.page
        page.route("**/api/community/session", lambda route: route.fulfill(json={"name": None}))
        for path in ('/zh/blog/java-draft-token-ledger/', '/reading/121-dongpo-a-name-for-a-little-pavilion/'):
            page.goto(self.base + path)
            expect(page.locator('button.focus-reading')).to_be_visible()
            page.click('button.focus-reading')
            expect(page.locator('.site-header')).to_be_hidden()
            page.keyboard.press('Escape')
            expect(page.locator('.site-header')).to_be_visible()
        path = '/zh/blog/java-draft-token-ledger/'
        page.goto(self.base + path)
        expect(page.get_by_text('暂停计时', exact=True)).to_be_visible()
        page.locator('article .prose').first.evaluate('(el)=>scrollBy(0,el.getBoundingClientRect().top + el.offsetHeight*.4-110)')
        page.goto(self.base + '/zh/')
        page.goto(self.base + path)
        page.get_by_role('button', name='回到上次位置').click()
        expect(page.locator('article .prose').first).to_be_in_viewport()
        fraction = page.locator('article .prose').first.evaluate('(el)=>(110-el.getBoundingClientRect().top)/el.offsetHeight')
        self.assertAlmostEqual(fraction, .4, delta=.05)

    def test_desk_quick_links_and_search(self):
        page = self.page
        for prefix in ['/zh', '']:
            page.goto(self.base + prefix + '/')
            page.locator('.phone-bar a[href$="/algorithms/"]').click()
            first = page.locator('.bank-list [data-solved] .bank-question strong').first
            expect(first).to_be_visible()
            self.assertLess(first.bounding_box()['y'], 440)
            page.locator('#bank-find').fill('002')
            page.locator('.site-search-link').click()
            field = page.locator('#library-search')
            field.fill('JSON')
            expect(page.locator('#library-results a').first).to_have_attribute('href', prefix + '/tool/json/')
            page.keyboard.press('Escape')
            self.assertNotIn('q=', page.url)
            expect(page.locator('#bank-find')).to_have_value('002')
            page.goto(self.base + prefix + '/tool/')
            page.locator('.site-search-link').click()
            field.fill('002')
            expect(page.locator('#library-results a').first).to_have_attribute('href', prefix + '/ai/lab/code/#uptime/py')
            page.locator('[data-scope="games"]').click()
            field.fill('2048')
            expect(page.locator('#library-results a').first).to_have_attribute('href', prefix + '/play/2048/')

    def test_menu_destinations_and_mixed_search(self):
        page = self.page
        for width, prefix, query, destination in [
            (390, '/zh/', '算法题库', 'ai/lab/algorithms/'),
            (1280, '/', 'sign in', 'account/?view=login#account'),
        ]:
            page.set_viewport_size({'width': width, 'height': 820})
            page.goto(self.base + prefix)
            toggle = page.locator('#nav-toggle' if width < 1021 else '#section-toggle')
            toggle.press('Enter')
            expect(page.locator('#section-list')).to_be_visible()
            page.keyboard.press('Escape')
            expect(toggle).to_be_focused()
            field = page.locator('#library-search')
            field.fill(query)
            expect(page.locator('#library-results a').first).to_have_attribute('href', prefix + destination)
            field.fill('Java')
            expect(page.locator('#library-results a[href*="/labs/java-api/"]')).to_be_visible()
            expect(page.locator('#library-results a[href*="/blog/"]').first).to_be_visible()

    def test_parallel_excerpt(self):
        page = self.page
        page.goto(self.base + '/reading/26-spear-and-shield/')
        page.locator('[data-parallel] summary').click()
        expect(page.locator('.parallel-copy p').first).to_contain_text('楚人')
        expect(page.locator('.parallel-copy')).not_to_contain_text('白话译文')

    def test_reading_to_practice(self):
        page = self.page
        for prefix, counterpart in [('/zh', 'Tao Yuanming'), ('', '陶靖节')]:
            page.goto(self.base + prefix + '/reading/121-dongpo-a-name-for-a-little-pavilion/')
            page.locator('[data-parallel] summary').click()
            expect(page.locator('.parallel-copy')).to_contain_text(counterpart)
            page.goto(self.base + prefix + '/blog/gps-four-satellites/')
            expect(page.locator('.prose #experiment')).to_be_visible()
            page.goto(self.base + prefix + '/blog/ai-search-to-answer/#retrieval')
            expect(page.locator('#retrieval-k')).to_be_in_viewport()
            for k, metrics in [('1', ['0%', '0%']), ('2', ['50%', '50%']),
                               ('3', ['50%', '33.3%']), ('4', ['100%', '50%'])]:
                page.locator('#retrieval-k').fill(k)
                expect(page.locator('.metric-pair strong')).to_have_text(metrics)
            page.locator('#retrieval a[href$="#recall/js"]').click()
            expect(page.locator('#lab-task')).to_have_value('recall')
            page.locator('[data-prepare]').click()
            expect(page.locator('.question-draft textarea')).to_have_value(re.compile('50[.]0%'))
            page.keyboard.press('Escape')

    def test_local_tools_shelf_and_comparison(self):
        page = self.page
        page.goto(self.base + '/zh/tool/')
        page.locator('.detect-tool summary').click()
        for sample, suffix in [('1700000000', 'lab/#timestamp'), ('{"demo":true}', 'json/')]:
            page.locator('#detect-example').fill(sample)
            page.locator('[data-detect]').click()
            expect(page.locator('.detect-tool a')).to_have_attribute('href', suffix)
            self.assertTrue(page.url.endswith('/zh/tool/'))
        page.evaluate("localStorage.setItem('sakura:code:v1:uptime:java','test draft')")
        page.goto(self.base + '/zh/account/#shelf')
        page.locator('[data-shelf-type]').select_option('drafts')
        page.locator('[data-shelf-query]').fill('002')
        expect(page.locator('[data-shelf-list] a')).to_have_attribute('href', '/zh/ai/lab/code/#uptime/java')
        page.goto(self.base + '/zh/labs/java-api/?case=java-api-booleanutils-istrue&with=java-api-booleanutils-isfalse#inspect')
        rows = page.locator('#lab-aligned-rows tbody tr:visible')
        expect(rows).to_have_count(3)
        page.locator('[data-differences]').check()
        expect(rows).to_have_count(2)

    def test_responsive_navigation(self):
        page = self.page
        page.goto(self.base + "/blog/java-mcp-skills-introduction/")
        page.locator("#theme-toggle").click()
        for width in [320, 361, 390, 411, 481, 540, 768, 1080, 1081, 1221, 1440]:
            page.set_viewport_size({"width": width, "height": 840})
            page.evaluate("() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))")
            overflow = page.evaluate("""() => ({
                width: document.body.scrollWidth,
                header: document.querySelector('.header-actions').getBoundingClientRect().right
            })""")
            self.assertLessEqual(max(overflow.values()), width, (width, overflow))


if __name__ == "__main__":
    unittest.main()
