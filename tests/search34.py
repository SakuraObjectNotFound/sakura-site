"""Global and bilingual AI library search from a visitor's perspective."""
import unittest
from urllib.parse import urlsplit, parse_qs
from playwright.sync_api import expect
import reading_interface


class Search34(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def library(self, prefix='/zh', width=360, suffix=''):
        p = self.page
        p.set_viewport_size({'width': width, 'height': 740})
        p.goto(self.base + prefix + '/ai/library/' + suffix)
        self.filters = p.locator('[data-resources]')
        self.query = self.filters.locator('[data-query]')
        self.visible = self.filters.locator('[data-item]:visible')
        expect(self.query).to_be_visible()
        return p

    def slugs(self):
        return self.visible.evaluate_all('rows=>rows.map(row=>row.dataset.item)')

    def test_acronym_search(self):
        for prefix in ('/zh', ''):
            p = self.library(prefix)
            self.query.fill('RAG')
            slugs = self.slugs()
            self.assertIn('ai-search-to-answer', slugs)
            self.assertNotIn('ai-energy-mean-above-p90', slugs)
            for term in ('RAG', '模型上下文协议'):
                p.locator('.site-search-link').click()
                search = p.locator('#library-search')
                search.fill(term)
                links = p.locator('#library-results a')
                expect(links.first).to_be_visible()
                paths = links.evaluate_all('list=>list.map(a=>a.pathname)')
                self.assertTrue(any(('rag' if term == 'RAG' else 'mcp') in s for s in paths), paths)
                self.assertFalse(any('/energy/' in s or '/reading/' in s for s in paths), paths)
                search.press('Escape')

    def test_aliases_and_language(self):
        p = self.library()
        self.query.fill('人工智能')
        expect(self.filters.locator('[data-intro]')).to_be_visible()
        self.assertTrue(0 < len(self.slugs()) < 12)
        self.query.fill('大模型')
        self.assertIn('ai-context-and-examples', self.slugs())
        self.query.fill('模型上下文协议')
        mcp = self.slugs()
        self.assertIn('langchain4j-mcp-unfinished-list', mcp)
        self.query.fill('MCP')
        self.assertEqual(mcp, self.slugs())
        self.query.fill('练习')
        self.filters.locator('[data-more]').click()
        exercises = self.slugs()
        for path, term in [('/ai/library/', '练习'), ('/zh/ai/library/', 'exercise')]:
            p.locator('.lang-switch').click()
            expect(p).to_have_url(self.base + path)
            expect(self.query).to_have_value(term)
            self.assertEqual(exercises, self.slugs())
            self.query.fill('exercise')
            self.filters.locator('[data-more]').click()

    def test_public_filters_and_sources(self):
        p = self.library(width=320, suffix='?section=news')
        source = self.filters.locator('[data-source]')
        story = self.visible.filter(has=p.locator('a[href*="live-video-interruption-test"]'))
        for brand in ['Google', 'OpenAI']:
            source.select_option(brand)
            expect(story).to_have_count(1)
            expect(story.locator('a[href^="https://blog.google/"]')).to_be_visible()
            expect(story.locator('a[href^="https://openai.com/"]')).to_be_visible()
        source.select_option('Model Context Protocol')
        self.assertGreater(source.bounding_box()['width'], 230)
        expect(self.visible.locator('time')).to_contain_text('事件')
        self.filters.locator('[data-section]').select_option('glossary')
        expect(source).to_be_disabled()
        self.filters.locator('[data-month]').select_option('2026-11')
        expect(self.filters.locator('[data-drop-month]')).to_be_visible()
        self.assertEqual(parse_qs(urlsplit(p.url).query), {'month':['2026-11'], 'section':['glossary']})
        self.filters.locator('[data-drop-month]').click()
        expect(self.visible.first).to_be_visible()
        self.query.fill('别传到网址')
        self.assertEqual(p.url, self.base + '/zh/ai/library/?section=glossary')
        self.filters.locator('[data-clear]').click()
        self.assertEqual(p.url, self.base + '/zh/ai/library/')

    def test_search_all_and_back(self):
        p = self.library()
        self.query.fill('pgvector')
        self.filters.locator('[data-site-search]').click()
        expect(p).to_have_url(self.base + '/zh/')
        expect(p.locator('#library-search')).to_have_value('pgvector')
        expect(p.locator('#library-results a[href*="spring-ai-rag-existing-spring-boot"]')).to_be_visible()
        expect(p.locator('#library-results a[href*="/labs/ai-wheel/"]')).to_be_visible()
        p.go_back()
        expect(self.query).to_have_value('pgvector')
        expect(self.filters.locator('[data-site-search]')).to_be_in_viewport()

    def test_comparison_filter(self):
        for prefix in ('/zh', ''):
            self.library(prefix)
            self.query.fill('field-notes-ai-wheel')
            self.filters.locator('[data-hands]').check()
            self.filters.locator('[data-comparisons]').check()
            link = self.visible.locator('[data-compare]')
            expect(link).to_be_visible()
            url = urlsplit(link.get_attribute('href'))
            self.assertEqual(url.path, prefix + '/labs/ai-wheel/')
            self.assertEqual(parse_qs(url.query), {'case':['ai-wheel-accelerate-1-13-0'],
                                                   'with':['ai-wheel-accelerate-1-16-0']})

    def test_deep_list_language_position(self):
        p = self.library(prefix='')
        for _ in range(3):
            self.filters.locator('[data-more]').click()
        row = self.visible.nth(44)
        slug = row.get_attribute('data-item')
        row.evaluate("el=>el.scrollIntoView({block:'center',behavior:'instant'})")
        p.locator('.lang-switch').click()
        expect(p).to_have_url(self.base + '/zh/ai/library/')
        expect(self.filters.locator(f'[data-item="{slug}"] h3')).to_be_in_viewport()


if __name__ == '__main__':
    unittest.main()
