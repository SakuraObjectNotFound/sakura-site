"""Run every new local-tool sample on the built site with its deployed CSP."""
import unittest

import tool_workbenches


class Toolkit(unittest.TestCase):
    # Reuse the NavigationFiles server and Chromium setup without inheriting PDF/CSV tests.
    setUpClass = classmethod(tool_workbenches.ToolWorkbenches.setUpClass.__func__)

    def test_zh_mobile(self):
        self.check_tools("zh/", 360)

    def test_en_desktop(self):
        self.check_tools("", 1280)

    def check_tools(self, lang, width):
        page = self.browser.new_page(viewport={"width": width, "height": 830}, reduced_motion="reduce")
        self.addCleanup(page.close)
        page.set_default_timeout(15_000)
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.expose_function("reportKitCSP", lambda directive: errors.append("CSP " + directive))
        page.add_init_script("""document.addEventListener('securitypolicyviolation',
            event => window.reportKitCSP(event.effectiveDirective))""")

        def check_request(request):
            if (request.method not in ("GET", "HEAD")
                    or not request.url.startswith((self.base + "/", "data:", "blob:" + self.base + "/"))
                    or request.resource_type in ("xhr", "fetch", "eventsource")):
                errors.append(f"Unexpected request {request.method} {request.url[:100]}")

        page.on("request", check_request)
        page.on("websocket", lambda socket: errors.append("Unexpected WebSocket"))

        def visit(url):
            response = page.goto(url, wait_until="load")
            self.assertTrue(response.ok, url)
            self.assertIn("connect-src 'none'", response.headers.get("content-security-policy", ""), url)
            self.assertTrue(page.evaluate("document.documentElement.scrollWidth <= innerWidth"), url)

        def check_empty():
            self.assertTrue(page.evaluate("""() => {
                const $ = selector => document.querySelector(selector);
                return $('.kit-output').hidden && !$('.kit-blank').hidden && $('#kit-copy').hidden
                    && !$('#kit-text').value && !$('#kit-summary').textContent
                    && !document.querySelector('#kit-downloads > *, #kit-preview > *, #kit-table > *');
            }"""), "stale result or download after clearing")

        directory = self.base + "/" + lang + "tool/"
        visit(directory)
        cards = page.locator("[data-tool-card][data-kit]").evaluate_all(
            "nodes => nodes.map(card => [card.dataset.id, card.querySelector('a').href])")
        self.assertIn(len(cards), (24, 48))
        self.assertEqual(len({name for name, _ in cards}), len(cards))
        self.assertFalse(errors, errors)
        for name, url in cards:
            with self.subTest(tool=name, width=width):
                errors.clear()
                self.assertEqual(url, directory + name + "/")
                visit(url)
                self.assertEqual(page.get_attribute("[data-local-tool]", "data-local-tool"), name)
                page.wait_for_selector("#kit-run:enabled, .kit-message.error")
                self.assertFalse(page.locator(".kit-message.error").count(), page.inner_text(".kit-message"))
                page.click("#kit-sample")
                page.wait_for_selector(".kit-output:not([hidden]), .kit-message.error", timeout=30_000)
                self.assertFalse(page.locator(".kit-message.error").count(), page.inner_text(".kit-message"))
                self.assertTrue(page.locator(".kit-output").evaluate("""output =>
                    !!(output.querySelector('#kit-text').value.trim()
                    || output.querySelector('#kit-downloads a[download][href^="blob:"], #kit-table tbody td, #kit-preview > *'))
                """), "sample produced only a status message")
                self.assertTrue(page.evaluate("document.documentElement.scrollWidth <= innerWidth"), url)
                if name == "wav-trim":
                    # Listen for metadata without evaluating a string under the deployed CSP.
                    duration = page.locator("#kit-preview audio").evaluate("""audio => {
                        if (audio.readyState >= 1) return audio.duration;
                        return new Promise(resolve => {
                            audio.addEventListener("loadedmetadata", () => resolve(audio.duration), {once:true});
                            audio.addEventListener("error", () => resolve(0), {once:true});
                            setTimeout(() => resolve(0), 15000);
                        });
                    }""")
                    self.assertGreater(duration, 0)
                if name == "json-pointer":
                    page.fill("#k-pointer", "/items/0/name")
                    check_empty()
                    page.click("#kit-run")
                    page.wait_for_selector(".kit-output")
                page.click("#kit-clear")
                if name == "json-pointer":
                    page.click("#guard-proceed")
                check_empty()
                self.assertEqual(page.locator("#kit-form input[type=file]").evaluate_all(
                    "nodes => nodes.reduce((n, el) => n + el.files.length, 0)"), 0)
                self.assertFalse(errors, errors)


if __name__ == "__main__":
    unittest.main()
