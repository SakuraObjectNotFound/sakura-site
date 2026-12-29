"""Bilingual AI desk, local filtering and article-to-exercise routes."""
import re
import unittest
from playwright.sync_api import expect
import reading_interface


class AiResources(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def layout(self):
        self.assertTrue(self.page.evaluate('document.documentElement.scrollWidth<=innerWidth'))

    def test_paths_and_mobile_menu(self):
        p = self.page
        p.set_viewport_size({'width': 320, 'height': 640})
        p.goto(self.base + '/zh/ai/')
        menu = p.locator('.mobile-sections')
        expect(menu).to_be_visible()
        expect(p.locator('.desk-tabs')).to_be_hidden()
        menu.locator('summary').click()
        expect(menu.locator('[href$="/glossary/"]')).to_be_visible()
        p.keyboard.press('Escape')
        expect(menu.locator('[href$="/glossary/"]')).to_be_hidden()
        for route in ('product', 'editorial', 'everyday', 'development'):
            p.locator(f'[data-track={route}]').click()
            expect(p.locator('.track:visible')).to_have_id('track-' + route)
            expect(p.locator('.track:visible a')).to_have_count(3)
            self.layout()
        p.locator('.lang-switch').click()
        expect(p.locator('#track-development')).to_be_visible()
        p.locator('#track-development a').nth(1).click()
        expect(p.locator('[data-article-exercise=renewal]')).to_be_in_viewport()
        p.set_viewport_size({'width': 1440, 'height': 900})
        p.goto(self.base + '/ai/')
        expect(p.locator('.desk-tabs')).to_be_visible()
        expect(p.locator('.desk-tabs a[href="/ai/library/"]')).to_be_visible()
        self.layout()

    def test_library_search_transfer_and_clear(self):
        p = self.page
        p.set_viewport_size({'width': 320, 'height': 690})
        p.goto(self.base + '/zh/ai/library/')
        query = p.locator('[data-resources] [data-query]')
        expect(query).to_be_visible()
        expect(p.locator('[data-resources] [data-item]:visible')).to_have_count(12)
        p.locator('[data-resources] [data-more]').click()
        expect(p.locator('[data-resources] [data-item]:visible')).to_have_count(24)
        p.locator('[data-resources] [data-source]').select_option(label='LangChain4j')
        p.locator('[data-resources] [data-month]').select_option('2026-12')
        p.locator('[data-hands]').check()
        query.fill('续借 MCP')
        match = p.locator('[data-resources] [data-item]:visible')
        expect(match).to_have_count(1)
        expect(match.locator('h3')).to_contain_text('续借')
        expect(match.locator('a[target="_blank"]')).to_have_attribute('href', re.compile('^https://github.com/langchain4j/'))
        self.layout()
        p.locator('.lang-switch').click()
        expect(p).to_have_url(self.base + '/ai/library/?section=news&month=2026-12')
        expect(query).to_have_value('续借 MCP')
        expect(match.locator('h3')).to_contain_text('Renew')
        expect(p.locator('[data-hands]')).to_be_checked()
        expect(p.locator('[data-resources] [data-section]')).to_have_value('news')
        query.fill('zz-no-result-1234')
        expect(p.locator('[data-resources] [data-empty]')).to_be_visible()
        p.locator('[data-resources] [data-clear]').click()
        expect(query).to_be_focused()
        expect(query).to_have_value('')
        expect(match).to_have_count(12)
        query.fill('shopping list')
        match.locator('[data-try]').first.click()
        expect(p.locator('#article-exercise')).to_be_in_viewport()
        p.go_back()
        expect(query).to_have_value('shopping list')
        self.layout()

    def test_glossary_and_news(self):
        p = self.page
        for prefix in ('/zh', ''):
            p.goto(self.base + prefix + '/ai/glossary/')
            expect(p.locator('.term-index a')).to_have_count(11)
            p.locator('.term-index [href="#term-ai-search-to-answer"]').click()
            expect(p.locator('#term-ai-search-to-answer h2')).to_be_in_viewport()
            p.locator('#term-ai-search-to-answer [href$="#retrieval"]').click()
            expect(p.locator('#retrieval')).to_be_in_viewport()
            p.goto(self.base + prefix + '/ai/news/')
            p.locator('.desk-lookup').click()
            expect(p.locator('[data-resources] [data-section]')).to_have_value('news')
            self.assertEqual(0, p.locator('[data-item]:visible:not([data-topic=news])').count())
            p.goto(self.base + prefix + '/ai/month/2026-12/')
            item = p.locator('[data-kind]').filter(has=p.locator('[href$="/ai-shopping-list-wednesday/"]'))
            expect(item.locator('.sources a').first).to_have_attribute('href', re.compile('^https://blog.google/'))
            expect(item.locator('.sources a').last).to_have_attribute('href', prefix + '/blog/ai-shopping-list-wednesday/#article-exercise')
            self.layout()

    def test_global_search_to_library(self):
        p = self.page
        for prefix, title in (('/zh', 'AI 资料库'), ('', 'AI Library')):
            p.goto(self.base + prefix + '/ai/')
            p.locator('.site-search-link').click()
            p.locator('#library-search').fill(title)
            expect(p.locator(f'#library-results a[href="{prefix}/ai/library/"]').first).to_be_visible()


if __name__ == '__main__':
    unittest.main()
