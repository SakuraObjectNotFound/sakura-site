"""Regression coverage for discovery, practice and reading continuity."""
import re
import unittest
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import expect

import reading_interface


class SearchAndPractice(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def test_solo_bank(self):
        p = self.page
        for prefix, width in [('/zh', 390), ('', 1440)]:
            p.set_viewport_size({'width': width, 'height': 844})
            code = self.base + prefix + '/ai/lab/code/'
            p.goto(code + '?path=java&study=solo#net-change/java')
            p.evaluate("""() => {
                const key = 'sakura:code:v1:net-change:java';
                localStorage.setItem(key, '// regular');
                localStorage.setItem(key + ':solo', '// independent');
                localStorage.setItem('sakura:algorithms:v1', '["net-change"]');
                localStorage.setItem('sakura:algorithms:v1:solo', '["uptime","best-hour"]');
            }""")
            p.locator('#lab-bank').click()
            expect(p.locator('#bank-solo')).to_be_visible()
            expect(p.locator('#bank-count')).to_contain_text('2 /')
            expect(p.locator('#bank-mode')).to_have_value('java')
            p.locator('#bank-next').click()
            self.assertIn('study=solo', p.url)
            p.locator('#bank-find').fill('001')
            expect(p.locator('.bank-list [data-ex="net-change"]')).to_have_attribute('data-solved', 'false')
            p.locator('.bank-list a').first.click()
            expect(p.locator('#lab-source')).to_have_value('// independent')
            expect(p.locator('#lab-solution')).to_be_hidden()
            p.locator('#lab-bank').click()
            expect(p.locator('#bank-count')).to_contain_text('2 /')
            p.once('dialog', lambda dialog: dialog.accept())
            p.locator('#bank-clear').click()
            expect(p.locator('#bank-count')).to_contain_text('0 /')
            self.assertEqual(p.evaluate("localStorage.getItem('sakura:algorithms:v1')"), '["net-change"]')
            self.assertEqual(p.evaluate("localStorage.getItem('sakura:code:v1:net-change:java:solo')"), '// independent')
            p.locator('#bank-exit').click()
            expect(p.locator('#bank-solo')).to_be_hidden()
            expect(p.locator('#bank-count')).to_contain_text('1 /')
            p.locator('.bank-list a').first.click()
            expect(p.locator('#lab-source')).to_have_value('// regular')
            self.assertFalse(p.locator('#lab-solution').evaluate('el => el.hidden'))

    def test_home_privacy_and_shared_url(self):
        p = self.page
        p.goto(self.base + '/zh/')
        field = p.locator('#library-search')
        field.fill('Java 线程池')
        link = p.locator('#library-results a[href*="java-bounded-queue"]').first
        expect(link).to_be_visible()
        self.assertNotIn('q=', p.url)
        with p.expect_request(lambda request: request.is_navigation_request()) as sent:
            link.click()
        self.assertNotIn('q=', sent.value.header_value('referer') or '')
        p.go_back()
        expect(field).to_have_value('Java 线程池')
        p.reload()
        expect(field).to_have_value('Java 线程池')
        p.goto(self.base + '/?q=thread+pool')
        expect(field).to_have_value('thread pool')
        expect(p.locator('#library-results li a').first).to_be_visible()
        self.assertNotIn('q=', p.url)
        p.locator('[data-clear-query]').click()
        self.assertIsNone(p.evaluate('history.state?.libraryQuery'))

    def test_topic_parity_and_languages(self):
        p = self.page
        for prefix, term in [('/zh','滑动窗口'), ('','sliding window')]:
            p.goto(self.base + prefix + '/ai/lab/algorithms/?study=solo')
            p.locator('#bank-find').fill(term)
            expect(p.locator('#bank-total')).to_contain_text('35')
            row = '.bank-list [data-ex]'
            expected = p.locator(row).evaluate_all('rows => rows.map(a => a.dataset.ex)')
            p.locator('#bank-next').click()
            expected += p.locator(row).evaluate_all('rows => rows.map(a => a.dataset.ex)')
            p.locator('#library-search').fill(term)
            p.locator('#library-results [data-scope=problems]').click()
            expect(p.locator('#library-results output')).to_contain_text('35')
            more = p.locator('[data-more-results]')
            for _ in range(4):
                more.click()
            results = p.locator('#library-results li a')
            expect(results).to_have_count(35)
            self.assertCountEqual(results.evaluate_all("els => els.map(a => a.hash.slice(1).split('/')[0])"), expected)
            p.keyboard.press('Escape')
            for mode in ('java','ts','js','py'):
                p.locator('#bank-mode').select_option(mode)
                p.locator('#bank-find').fill('004')
                p.locator('#library-search').fill('004')
                expect(results.first).to_have_attribute('href', re.compile(r'study=solo#best-hour/' + mode + '$'))
                p.keyboard.press('Escape')

    def test_article_languages(self):
        p = self.page
        for prefix, term in [('/zh','线程池'), ('','thread pool')]:
            p.goto(self.base + prefix + '/blog/?q=' + term)
            target = p.locator('[data-article-grid] a[href*="java-bounded-queue"]')
            expect(target).to_be_visible()
            p.locator('[data-language-switch]').first.click()
            expect(target).to_be_visible()
            expect(p.locator('[data-article-search]')).to_have_value(term)
            p.locator('[data-article-search]').fill('NothingMatches9467')
            p.locator('[data-article-reset]').click()
            expect(p.locator('[data-article-search]')).to_have_value('')

    def test_return_from_reading(self):
        p = self.page
        for prefix in ['/zh', '']:
            path = self.base + prefix + '/reading/?q=苏轼'
            p.goto(path)
            p.locator('[data-search-results] [data-more]').click()
            chosen = p.locator('[data-results] li a').nth(32)
            destination = chosen.get_attribute('href')
            chosen.click()
            p.locator('[data-reading-return]').click()
            expect(chosen).to_be_focused()
            expect(chosen).to_be_in_viewport()
            self.assertNotIn('q', parse_qs(urlsplit(p.url).query))
            expect(p.locator('#reading-query')).to_have_value('苏轼')
            p.goto(self.base + destination)
            expect(p.locator('[data-reading-return]')).to_be_hidden()


if __name__ == '__main__':
    unittest.main()
