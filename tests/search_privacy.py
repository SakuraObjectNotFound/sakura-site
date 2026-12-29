"""Bilingual search privacy, recovery, mobile controls and return positions."""
import unittest
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import expect
import reading_interface


class SearchPrivacy(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def test_only_share_includes_the_query(self):
        p = self.page
        p.add_init_script("""Object.defineProperty(navigator,'clipboard',
            {value:{writeText:async value=>window.shared=value}})""")
        p.goto(self.base + '/zh/')
        p.locator('#library-search').fill('Java')
        p.locator('[data-scope=articles]').click()
        p.locator('[data-more-results]').click()
        links = p.locator('#library-results li a')
        for _ in range(2):
            p.locator('.lang-switch').click()
            expect(links).to_have_count(16)
            expect(p.locator('[data-scope=articles]')).to_have_attribute('aria-pressed','true')
            self.assertNotIn('q=',p.url)
        links.nth(8).focus()
        p.reload()
        expect(links.nth(8)).to_be_focused()
        p.locator('[data-share-query]').click()
        shared = p.evaluate('window.shared')
        self.assertEqual(parse_qs(urlsplit(shared).query), {'q':['Java'],'scope':['articles']})
        p.goto(shared)
        expect(links).to_have_count(8)
        expect(p.locator('[data-scope=articles]')).to_have_attribute('aria-pressed','true')
        self.assertNotIn('q=',p.url)
        p.locator('[data-clear-query]').click()
        if p.locator('[data-search-close]').is_visible():
            p.locator('[data-search-close]').click()
        p.locator('.lang-switch').click()
        expect(p.locator('#library-search')).to_have_value('')

    def test_local_queries_are_private_across_languages(self):
        p = self.page
        leaked = []
        def record(request):
            if 'q=' in request.url or 'q=' in request.headers.get('referer',''):
                leaked.append(request.resource_type)
        p.on('request', record)
        for path, selector, term in [('blog','[data-article-search]','线程池'),
                                     ('reading','#reading-query','苏轼'),
                                     ('ai/lab/algorithms','#bank-find','sliding window'),
                                     ('tool','#tool-search-input','PDF')]:
            p.goto(self.base + '/zh/' + path + '/')
            field = p.locator(selector)
            field.fill(term)
            for _ in range(2):
                p.locator('.lang-switch').click()
                expect(field).to_have_value(term)
                self.assertNotIn('q=', p.url)
            p.reload()
            expect(field).to_have_value(term)
            if path=='tool':
                p.locator('[data-tool-card]:visible a').first.click()
                self.assertNotIn('q=',p.evaluate('document.referrer'))
                p.go_back()
                expect(field).to_have_value(term)
            field.fill('')
            p.locator('.lang-switch').click()
            expect(field).to_have_value('')
        self.assertFalse(leaked)

    def test_bank_returns_to_problem(self):
        p = self.page
        p.set_viewport_size({'width':320,'height':640})
        for prefix, word in [('/zh','滑动窗口'),('','sliding window')]:
            p.goto(self.base + prefix + '/ai/lab/algorithms/')
            p.locator('#bank-find').fill(word)
            p.locator('#bank-mode').select_option('java')
            p.locator('#bank-next').click()
            row = p.locator('.bank-list a').nth(7)
            row.click()
            expect(p.locator('#lab-mode')).to_have_value('java')
            self.assertFalse(urlsplit(p.url).query)
            p.locator('#lab-bank').click()
            expect(p.locator('#bank-find')).to_have_value(word)
            expect(p.locator('#bank-page')).to_have_value('2')
            expect(row).to_be_focused()
            expect(row).to_be_in_viewport(ratio=1)

    def test_topics_and_retry(self):
        p = self.page
        p.goto(self.base + '/zh/blog/')
        expect(p.locator('[data-article-more]')).to_be_visible()
        grid = p.locator('[data-article-grid] a')
        def ids():
            return sorted(grid.evaluate_all("links=>links.map(a=>a.pathname.replace(/^\\/zh\\//,'/'))"))
        for topic, other in [('科普','Explainers'), ('Deep dives','技术长文')]:
            p.locator(f'[data-article-topic="{topic}"]').click()
            expect(p.locator('[data-article-topic][aria-pressed=true]')).to_have_text(topic)
            more = p.locator('[data-article-more]')
            if topic=='Deep dives':
                expect(more).to_be_visible()
                more.click()
            expect(more).to_be_hidden()
            # Loading also hides the More button and clears obsolete cards.
            expect(grid.first).to_be_visible()
            before = ids()
            self.assertTrue(before)
            p.locator('.lang-switch').click()
            expect(p.locator('[data-article-topic][aria-pressed=true]')).to_have_text(other)
            expect(grid).to_have_count(len(before))
            self.assertEqual(before,ids())
        p.goto(self.base+'/blog/')
        p.route('**/blog/catalogue.json',lambda r:r.abort(),times=1)
        p.locator('[data-article-search]').fill('zzz-none-406')
        retry = p.locator('[data-article-more]')
        expect(retry).to_have_text('Retry')
        expect(grid).to_have_count(0)
        expect(retry).to_be_in_viewport()
        retry.click()
        expect(p.locator('[data-article-empty]')).to_be_visible()

    def test_tool_search_within_favorites(self):
        p = self.page
        p.goto(self.base + '/zh/tool/')
        p.locator('[data-tool-card][data-id=json] [data-favorite-button]').click()
        p.locator('[data-filter=favorites]').click()
        field = p.locator('#tool-search-input')
        field.fill('PDF')
        cards = p.locator('[data-tool-card]:visible')
        expect(cards).to_have_count(0)
        p.locator('#empty-tools button').click()
        expect(cards).to_have_count(3)
        field.fill('')
        expect(cards).to_have_count(1)
        expect(cards.first).to_have_attribute('data-id','json')
        expect(p.locator('[data-filter=favorites]')).to_have_attribute('aria-pressed','true')

    def test_reading_return_after_language_change(self):
        p = self.page
        p.goto(self.base+'/zh/reading/')
        p.locator('#reading-query').fill('苏轼')
        p.locator('[data-search-results] [data-more]').click()
        target = p.locator('[data-results] li a').nth(32)
        for count in [1,2]:
            target.click()
            for _ in range(count):
                expect(p.locator('[data-reading-return]')).to_be_visible()
                p.locator('.lang-switch').click()
            p.locator('[data-reading-return]').click()
            expect(target).to_be_focused()
            expect(target).to_be_in_viewport()
            expect(p.locator('#reading-query')).to_have_value('苏轼')

    def test_more_button_clear_of_navigation(self):
        p = self.page
        for prefix in ['/zh','']:
            p.goto(self.base+prefix+'/')
            for w,h in [(740,320),(390,320),(320,568)]:
                p.set_viewport_size({'width':w,'height':h})
                p.locator('#library-search').fill('Java')
                more = p.locator('[data-more-results]')
                for n,fraction in enumerate([.08,.5,.92]):
                    expect(p.locator('#library-results li')).to_have_count(8*(n+1))
                    p.locator('#library-results').evaluate('el=>el.scrollTop=el.scrollHeight')
                    box = more.bounding_box()
                    bar = p.locator('.phone-bar').bounding_box()
                    if bar:
                        self.assertLess(box['y']+box['height'],bar['y'])
                    p.mouse.click(box['x']+box['width']/2,box['y']+box['height']*fraction)
                expect(p.locator('#library-results li')).to_have_count(32)
                p.locator('#library-search').press('Escape')
