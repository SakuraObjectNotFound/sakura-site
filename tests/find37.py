"""Search intent, keyboard navigation and bilingual reading position."""
import re
import unittest
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import expect
import reading_interface


class Find37(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def test_visible_share_and_search_terms(self):
        p = self.page
        p.add_init_script("""Object.defineProperty(navigator, 'clipboard',
            {value:{writeText:async value=>window.shared=value}})""")
        for prefix in ('/zh', ''):
            p.goto(self.base + prefix + '/')
            query = p.locator('#library-search')
            output = p.locator('#library-results output')
            links = p.locator('#library-results li a')
            query.fill('SpringBoot')
            p.locator('[data-scope=articles]').click()
            expect(links.first).to_be_visible()
            edit = p.locator('[data-edit-query]')
            expect(edit).to_be_in_viewport()
            expect(edit).to_contain_text('SpringBoot')
            expect(query).not_to_be_focused()
            p.locator('[data-share-query]').click()
            self.assertNotIn('q=',p.url)
            self.assertEqual(parse_qs(urlsplit(p.evaluate('window.shared')).query),
                             dict(q=['SpringBoot'],scope=['articles']))
            edit.click()
            expect(query).to_be_focused()
            before = links.evaluate_all('es=>es.map(e=>e.href)')
            query.fill('Spring Boot')
            expect(links).to_have_count(len(before))
            self.assertEqual(before, links.evaluate_all('es=>es.map(e=>e.href)'))
            p.locator('[data-scope=tools]').click()
            for term in ('C++','C#'):
                query.fill(term)
                expect(output).to_contain_text('分类没有结果' if prefix else 'No results')
                expect(links).to_have_count(0)
            query.fill('json')
            expect(links.first).to_have_attribute('href',prefix+'/tool/json/')
            p.locator('[data-scope=problems]').click()
            for term in ('#271','271'):
                query.fill(term)
                expect(links).to_have_count(1)
                expect(links.first).to_contain_text('271')
            p.locator('[data-clear-query]').click()
            expect(edit).to_be_hidden()
            expect(query).to_have_value('')

    def test_more_topics_and_language(self):
        p = self.page
        p.set_viewport_size(dict(width=320,height=568))
        cards = p.locator('[data-article-grid] a')
        def ids():
            return sorted(cards.evaluate_all("es=>es.map(e=>e.pathname.replace(/^\\/zh\\//,'/'))"))
        for prefix, topic, count in [('/zh','光伏',1),('','Commercial energy storage',2)]:
            p.goto(self.base+prefix+'/blog/')
            p.locator('[data-article-topic-more]').click()
            p.locator('[data-topic-filter]').fill(topic)
            tag = p.locator(f'[data-article-topic="{topic}"]')
            tag.click()
            expect(p.locator('[data-topic-panel]')).to_be_hidden()
            expect(cards).to_have_count(count)
            expect(cards.first).to_be_in_viewport()
            before = ids()
            for turn in (0,1):
                p.locator('.lang-switch').click()
                expect(cards).to_have_count(count)
                self.assertEqual(before,ids())
                if turn==0 and prefix:
                    expect(p.locator('[data-article-topic="Solar power"]')).to_have_attribute('aria-pressed','true')
                if turn==0 and not prefix:
                    expect(p.locator('[data-foreign-topic]')).to_contain_text(topic)
            expect(tag).to_have_attribute('aria-pressed','true')
            p.locator('[data-article-topic=""]').click()
            expect(cards).to_have_count(24)

    def test_directory_wait_and_keyboard(self):
        p = self.page
        p.set_viewport_size(dict(width=1280,height=800))
        for prefix in ('/zh',''):
            p.goto(self.base+prefix+'/blog/')
            cards = p.locator('[data-article-grid] a')
            query = p.locator('[data-article-search]')
            expect(cards).to_have_count(24)
            pending = []
            p.route('**/blog/catalogue.json',lambda route:pending.append(route), times=1)
            with p.expect_request('**/blog/catalogue.json'):
                query.fill('SpringBoot')
            expect(cards).to_have_count(0)
            self.assertTrue(pending)
            pending[0].continue_()
            expect(cards.first).to_be_visible()
            before = cards.all_text_contents()
            query.fill('Spring Boot')
            expect(cards).to_have_count(len(before))
            self.assertEqual(before,cards.all_text_contents())
            query.fill('Java')
            expect(cards).to_have_count(24)
            p.locator('[data-article-more]').press('Enter')
            expect(cards).to_have_count(48)
            expect(cards.nth(24)).to_be_focused()
            p.keyboard.press('Tab')
            expect(cards.nth(25)).to_be_focused()

    def test_reader_hits_chapter(self):
        p = self.page
        for prefix in ('/zh',''):
            for shelf in ('','shelf/technology/'):
                p.goto(self.base+prefix+'/reading/'+shelf)
                p.locator('#reading-query').fill('JEP 514')
                link=p.locator('[data-search-results] a').first
                expect(link).to_have_attribute('href',re.compile('#case-070-jep-514$'))
                expect(link.locator('strong')).to_contain_text('JEP 514')
                link.click()
                expect(p.locator('article .prose h3[id^="jep-514"]').first).to_be_in_viewport()
                p.locator('[data-reading-return]').click()
                expect(link).to_be_focused()

    def test_resize_and_translate_block(self):
        p = self.page
        p.set_viewport_size(dict(width=375,height=740))
        p.goto(self.base+'/zh/reading/231-kong-yiji/')
        anchor = p.locator('[data-reading-block="1-7"]')
        anchor.evaluate("e=>scrollBy(0,e.getBoundingClientRect().y+e.offsetHeight*.45-120)")
        def check():
            expect(anchor).to_be_in_viewport()
            self.assertTrue(anchor.evaluate("e=>{const r=e.getBoundingClientRect();return r.top<135 && r.bottom>115}"))
        check()
        p.locator('.type-size').click()
        check()
        p.locator('[data-reader-settings] summary').click()
        p.locator('#reader-size').select_option('extra-large')
        p.locator('#reader-spacing').select_option('relaxed')
        p.keyboard.press('Escape')
        check()
        for prefix in ('','/zh'):
            p.locator('.lang-switch').click()
            expect(p).to_have_url(self.base+prefix+'/reading/231-kong-yiji/')
            expect(p.locator('[data-reader]')).to_have_attribute('data-text-size','extra-large')
            check()
            expect(p.locator('[data-reading-approximate]')).to_be_hidden()
