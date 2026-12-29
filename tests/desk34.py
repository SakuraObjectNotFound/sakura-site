"""Use the AI desk from a narrow screen, including direct and contextual entry."""
import unittest
from playwright.sync_api import expect
import reading_interface


class DeskPaths(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def switch(self):
        with self.page.expect_navigation():
            self.page.locator('.lang-switch').click()

    def test_case_checks(self):
        p = self.page
        p.set_viewport_size({'width': 360, 'height': 740})
        for track, anchor in [('development', 'article-exercise'), ('product', 'retrieval'),
                              ('everyday', 'mail-lab'), ('editorial', 'experiment')]:
            with self.subTest(track=track):
                p.goto(self.base + '/zh/ai/')
                p.locator('[data-track='+track+']').click()
                self.switch()
                card = p.locator('#track-'+track)
                expect(card).to_be_in_viewport()
                card.locator('a').nth(1).click()
                step = p.locator('#'+anchor+' [data-next-check]')
                expect(step).to_have_attribute('href', '/ai/#check-'+track)
                self.switch()
                expect(step).to_have_attribute('href', '/zh/ai/#check-'+track)
                step.click()
                check = p.locator('#check-'+track)
                expect(check).to_be_in_viewport()
                check.locator('summary').click()
                expect(check.locator('details p')).to_be_visible()
                self.switch()
                expect(check.locator('details p')).to_be_in_viewport()
                check.locator('a').first.click()
                expect(card).to_be_in_viewport()
                expect(check).to_be_hidden()

    def test_normal_entry_has_no_task(self):
        p = self.page
        p.goto(self.base + '/zh/ai/')
        p.locator('[data-track=development]').click()
        first = p.locator('#track-development a').first
        path = first.get_attribute('href')
        first.click()
        expect(p.locator('[data-origin-task]')).to_be_visible()
        p.locator('[data-origin-task] a').first.click()
        expect(p.locator('#article-exercise')).to_be_in_viewport()
        p.goto(self.base+'/zh/ai/')
        p.goto(self.base+path)
        expect(p.locator('.task-trail:visible')).to_have_count(0)

    def test_terms_and_series(self):
        p = self.page
        p.set_viewport_size({'width': 320, 'height': 568})
        p.goto(self.base+'/zh/ai/glossary/')
        p.locator('.term-index a').first.click()
        last = p.locator('#term-ai-skill-to-arguments')
        last.evaluate("e=>scrollBy(0,e.getBoundingClientRect().top-90)")
        self.switch()
        expect(last).to_be_in_viewport()
        expect(last.locator('a[href*="field-check"]')).to_be_visible()
        third = p.locator('#term-ai-embedding-lost-glove')
        third.locator('a').first.click()
        p.locator('.more-in-shelf a').first.click()
        expect(third).to_be_in_viewport()
        p.goto(self.base+'/zh/ai/guides/')
        expect(p.locator('.desk-item .lead-action')).to_have_count(6)
        entry = p.locator('.desk-item').nth(10)
        tag = entry.get_attribute('id')
        entry.evaluate("e=>scrollBy(0,e.getBoundingClientRect().top-112)")
        self.switch()
        expect(p.locator('#'+tag)).to_be_in_viewport()
        p.goto(self.base+'/blog/ai-attention-three-microphones/')
        p.locator('.prose details summary').last.click()
        expect(p.locator('.prose details').last).to_contain_text('0.6 × host')

    def test_month_and_dates(self):
        p=self.page
        for prefix in ('/zh',''):
            p.goto(self.base+prefix+'/ai/month/2026-12/')
            p.locator('[data-news-filter]').select_option('software')
            self.switch()
            expect(p.locator('[data-news-filter]')).to_have_value('software')
            expect(p.locator('[data-news-day] li:visible')).to_have_count(1)
            p.goto(self.base+prefix+'/ai/news/')
            oct_links=p.locator('#m-2026-10 a')
            expect(oct_links).to_have_count(2)
            self.assertIn('?month=2026-10',oct_links.first.get_attribute('href'))
            expect(p.locator('#m-2026-12 .month-count')).to_contain_text('16')
            p.goto(self.base+prefix+'/blog/ai-shopping-list-wednesday/')
            row=p.locator('.post-meta')
            expect(row).to_contain_text('事件' if prefix else 'Event')
            expect(row).to_contain_text('发布' if prefix else 'Published')

    def test_landscape_menu(self):
        p=self.page
        for w,h in [(740,320),(844,390)]:
            p.set_viewport_size({'width':w,'height':h})
            p.goto(self.base+'/zh/ai/')
            menu=p.locator('.mobile-sections')
            menu.locator('summary').click()
            options=menu.locator('details a')
            for index in (0,-1):
                if index: options.last.scroll_into_view_if_needed()
                expect(options.nth(index)).to_be_in_viewport()
                p.wait_for_function("""n=>{const a=document.querySelectorAll('.mobile-sections details a'),
                    e=a[n<0?a.length-1:0], r=e.getBoundingClientRect();
                    return e.contains(document.elementFromPoint(r.x+8,r.bottom-3))}""",arg=index,timeout=3000)
            p.keyboard.press('Escape')
            expect(menu.locator('summary')).to_be_focused()
