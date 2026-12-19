"""Local-only checks for the bilingual usage tracker and its offline mode."""
import time
import unittest
from pathlib import Path
from functools import partial
from http.server import ThreadingHTTPServer
from threading import Thread
import os
from playwright.sync_api import expect, sync_playwright
from site_navigation import NavigationFiles


class CodexTracker(unittest.TestCase):
    def test_windows_history_and_calendar(self):
        site = Path(__file__).resolve().parents[1] / 'dist'
        with ThreadingHTTPServer(('127.0.0.1', 0), partial(NavigationFiles, directory=site)) as server:
            Thread(target=server.serve_forever, daemon=True).start()
            try:
                with sync_playwright() as pw:
                    browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
                    base = f'http://127.0.0.1:{server.server_port}'
                    now = int(time.time() * 1000)
                    data = {'source': 'https://codex-reset.com/', 'generated': now,
                            'outlook': {'at': now, 'day': 0, 'twoDays': 20,
                                        'deadline': {'end': now + 300000, 'url': 'https://x.com/example'}}, 'events': [
                        {'kind': kind, 'time': now - 86400000 * (n+1), 'url': 'https://x.com/example/status/1'}
                        for n, kind in enumerate(['cycle', 'notice', 'banked'] + ['cycle'] * 8)
                    ]}
                    for width, prefix in [(320, '/zh'), (1320, '')]:
                        with self.subTest(width=width):
                            page = browser.new_page(viewport={'width': width, 'height': 830}, timezone_id='Asia/Shanghai')
                            page.route('**/api/codex-reset', lambda route: route.fulfill(json=data))
                            page.goto(base + prefix + '/ai/codex-reset/')
                            expect(page.locator('#events li')).to_have_count(6)
                            page.locator('#more').click()
                            expect(page.locator('#events li')).to_have_count(11)
                            expect(page.locator('.credit a')).to_be_visible()
                            expect(page.locator('#prediction')).to_contain_text('24h 0%')
                            expect(page.locator('#deadline time')).to_be_visible()
                            expect(page.locator('#deadline time')).to_contain_text('前' if prefix else 'By')
                            expect(page.locator('#local-zone')).to_have_text('北京时间' if prefix else 'Asia/Shanghai')
                            expect(page.locator('#public-clock')).to_contain_text('00:0')
                            self.assertLess(page.locator('#deadline').bounding_box()['y'],
                                            page.locator('#elapsed').bounding_box()['y'])
                            self.assertTrue(page.locator('#deadline time').evaluate(
                                '(t) => t.offsetHeight <= parseFloat(getComputedStyle(t).lineHeight) + 1'))
                            page.locator('#kind').select_option('notice')
                            expect(page.locator('#events li')).to_have_count(1)
                            page.locator('[data-start]').first.click()
                            used = page.locator('input[type=number]').first
                            used.fill('45')
                            page.locator('.window button[type=submit]').first.click()
                            expect(page.locator('.compare').first).to_be_visible()
                            expect(page.locator('.compare').last).to_be_hidden()
                            self.assertTrue(page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'))
                            with page.expect_download() as download:
                                page.locator('[data-ics]').first.click()
                            self.assertIn('TRIGGER:-PT10M', download.value.path().read_text('utf-8'))
                            page.route('**/api/codex-reset', lambda route: route.fulfill(status=503))
                            page.reload()
                            expect(page.locator('#feed-state')).to_contain_text('离线' if prefix else 'Saved')
                            expect(page.locator('#outlook')).to_be_hidden()
                            expect(page.locator('#remaining')).to_be_hidden()
                            expect(page.locator('#deadline')).to_be_hidden()
                            expect(used).to_have_value('45')
                            page.locator('[data-clear]').first.click()
                            expect(page.locator('[data-ics]').first).to_be_hidden()
                            # Neither a probability nor a passed deadline confirms a reset.
                            data['outlook']['deadline']['end'] = now - 1
                            page.route('**/api/codex-reset', lambda route: route.fulfill(json=data))
                            page.locator('#refresh').click()
                            expect(page.locator('#next-state')).to_contain_text('等待确认' if prefix else 'awaiting')
                            expect(page.locator('#public-clock')).to_be_hidden()
                            data['outlook']['deadline']['end'] = now + 300000
                            page.route('**/api/codex-reset', lambda route: route.fulfill(
                                json={**data, 'outlook': {**data['outlook'], 'deadline': None}}))
                            page.locator('#refresh').click()
                            expect(page.locator('#next-state')).to_contain_text('暂未公布' if prefix else 'not yet announced')
                            expect(page.locator('#outlook')).to_be_visible()
                            expect(page.locator('#deadline')).to_be_hidden()
                            page.close()
                    browser.close()
            finally:
                server.shutdown()
