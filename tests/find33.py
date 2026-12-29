"""Directory startup, keyboard return, scoped sharing and parallel reading."""
import re
import unittest

from playwright.sync_api import expect
import reading_interface


class Find33(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def test_cold_directory_edits_and_composition(self):
        p = self.page
        for prefix in ('/zh', ''):
            for module, path, selector, term in [
                ('ArticleDirectory','/blog/','[data-article-search]','SpringBoot'),
                ('ReadingIndex','/reading/','#reading-query','JEP 514')
            ]:
                waiting = []
                pattern = re.compile('/(?:_astro|src/components)/'+module+r'[^/]*')
                p.route(pattern,lambda r: waiting.append(r),times=1)
                with p.expect_request(pattern):
                    p.goto(self.base+prefix+path,wait_until='commit')
                field = p.locator(selector)
                field.fill(term)
                self.assertTrue(waiting)
                waiting[0].continue_()
                p.wait_for_load_state('load')
                expect(field).to_have_value(term)
                if module=='ReadingIndex':
                    result = p.locator('[data-search-results] a').first
                    expect(result).to_have_attribute('href',re.compile('#case-070-jep-514$'))
                    field.dispatch_event('compositionstart')
                    field.fill('苏轼')
                    expect(result).to_have_attribute('href',re.compile('#case-070-jep-514$'))
                    field.dispatch_event('compositionend')
                    expect(result).not_to_have_attribute('href',re.compile('#case-070-jep-514$'))
                else:
                    expect(p.locator('[data-article-grid] a')).to_have_count(5)

    def test_chapter_continues_beyond_entry(self):
        p = self.page
        for prefix in ('/zh',''):
            p.goto(self.base+prefix+'/reading/')
            search=p.locator('#reading-query')
            search.fill('JEP 261')
            result=p.locator('[data-search-results] a').first
            result.click()
            p.wait_for_load_state('load')
            expect(p.locator('.prose h3[id^="jep-261"]')).to_be_in_viewport()
            anchor = p.locator('#case-070-jep-514')
            anchor.evaluate("e=>window.scrollBy(0,e.getBoundingClientRect().top-114)")
            p.locator('.lang-switch').click()
            expect(p).to_have_url(re.compile('#case-070-jep-514$'))
            expect(p.locator('.prose h3[id^="jep-514"]')).to_be_in_viewport()
            p.locator('[data-reading-return]').click()
            expect(result).to_be_focused()
            expect(search).to_have_value('JEP 261')

    def test_topics_and_other_kind(self):
        p = self.page
        options = p.locator('[data-topic-options] button:visible')
        more = p.locator('[data-article-topic-more]')
        query = p.locator('[data-topic-filter]')
        switch = p.locator('[data-other-kind]')
        for prefix in ('/zh',''):
            p.goto(self.base+prefix+'/blog/')
            more.click()
            for term in ('RAG','Spring Boot','MCP','Java'):
                query.fill(term)
                expect(options.first).to_have_text(term)
            options.first.click()
            more.click()
            query.fill('Java')
            expect(options.first).to_have_attribute('aria-pressed','true')
            query.fill('Apache Commons Lang')
            expect(options.first).to_have_attribute('data-topic-size','0')
            options.first.click()
            expect(switch).to_contain_text('171')
            switch.click()
            expect(p.locator('[data-article-kind]')).to_have_value('experiment')
            expect(p.locator('[data-article-count]')).to_contain_text('171')
            p.locator('[data-article-topic="Spring Boot"]').click()
            expect(switch).to_be_visible()
            switch.click()
            expect(p.locator('[data-article-kind]')).to_have_value('tutorial')
            expect(p.locator('[data-article-grid] a').first).to_be_visible()

    def test_summary_and_keyboard_back(self):
        p = self.page
        p.set_viewport_size(dict(width=1366,height=768))
        for prefix in ('/zh',''):
            p.goto(self.base+prefix+'/')
            p.locator('#library-search').fill('SpringBoot')
            p.locator('[data-scope=articles]').click()
            links=p.locator('#library-results a')
            expect(links).to_have_count(5)
            before=sorted(links.evaluate_all('links=>links.map(a=>a.pathname)'))
            self.assertIn(prefix+'/blog/java-ai-engineer-roadmap/',before)
            p.goto(self.base+prefix+'/blog/')
            search=p.locator('[data-article-search]')
            search.fill('SpringBoot')
            cards=p.locator('[data-article-grid] a')
            expect(cards).to_have_count(5)
            self.assertEqual(sorted(cards.evaluate_all('links=>links.map(a=>a.pathname)')),before)
            search.fill('Java')
            expect(cards).to_have_count(24)
            p.locator('[data-article-more]').press('Enter')
            expect(cards.nth(24)).to_be_focused()
            p.keyboard.press('Tab')
            expect(cards.nth(25)).to_be_focused()
            target=cards.nth(25).get_attribute('href')
            p.keyboard.press('Enter')
            p.wait_for_url(self.base+target)
            p.go_back()
            expect(cards.nth(25)).to_be_focused()
            expect(cards.nth(25)).to_be_in_viewport()
            p.keyboard.press('Tab')
            expect(cards.nth(26)).to_be_focused()
            p.keyboard.press('Shift+Tab')
            p.keyboard.press('Shift+Tab')
            expect(cards.nth(24)).to_be_focused()

    def test_copy_feedback_tracks_content(self):
        p = self.page
        p.add_init_script("""Object.defineProperty(navigator,'clipboard',{value:{
          writeText:async text=>{window.lastCopy=text;
            if(window.delayCopy)await new Promise(resolve=>window.finishCopy=resolve)}
        }})""")
        for prefix in ('/zh',''):
            p.goto(self.base+prefix+'/')
            q=p.locator('#library-search')
            q.fill('Java')
            p.locator('[data-scope=articles]').click()
            button=p.locator('[data-share-query]')
            label=button.inner_text()
            button.click()
            expect(button).to_have_text('已复制' if prefix else 'Copied')
            p.locator('[data-scope=problems]').click()
            self.assertEqual(button.inner_text(),label)
            button.click()
            q.fill('JEP 514')
            self.assertEqual(button.inner_text(),label)
            p.evaluate('window.delayCopy=true')
            button.click()
            q.fill('Spring Boot')
            p.evaluate('window.finishCopy()')
            self.assertEqual(button.inner_text(),label)
            self.assertNotIn('q=',p.url)

    def test_parallel_preferences_and_expand(self):
        p = self.page
        for prefix in ('/zh',''):
            p.set_viewport_size(dict(width=375,height=740))
            p.goto(self.base+prefix+'/reading/231-kong-yiji/')
            p.locator('[data-parallel] summary').click()
            parallel=p.locator('.parallel-copy')
            expect(parallel.locator('p').first).to_be_visible()
            parallel.evaluate("el=>{el.scrollIntoView({block:'center'});el.scrollTop=el.scrollHeight*.4}")
            pos="e=>Array.from(e.children).findIndex(n=>n.getBoundingClientRect().bottom>e.getBoundingClientRect().top+2)"
            before=parallel.evaluate(pos)
            p.locator('[data-reader-settings] summary').click()
            p.locator('#reader-size').select_option('extra-large')
            p.locator('#reader-spacing').select_option('relaxed')
            p.keyboard.press('Escape')
            p.wait_for_function("""()=>{const main=getComputedStyle(document.querySelector('#reading-text p'));
                const alt=getComputedStyle(document.querySelector('.parallel-copy p'));
                return main.fontSize===alt.fontSize && main.lineHeight===alt.lineHeight}""",timeout=4000)
            self.assertEqual(parallel.evaluate(pos),before)
            expect(parallel).to_be_in_viewport()
            p.set_viewport_size(dict(width=667,height=320))
            expand=p.locator('[data-expand-parallel]')
            expand.click()
            expect(expand).to_have_attribute('aria-expanded','true')
            self.assertTrue(parallel.evaluate("e=>e.scrollHeight<=e.clientHeight+1"))
            expand.click()
            expect(expand).to_have_attribute('aria-expanded','false')
            self.assertTrue(parallel.evaluate("e=>e.scrollHeight>e.clientHeight"))

    def test_detail_language_transfer_and_dismiss(self):
        p=self.page
        for prefix,path,w in [('/zh','/blog/js-data-first/',1280),('','/reading/231-kong-yiji/',390)]:
            p.set_viewport_size(dict(width=w,height=800))
            p.goto(self.base+prefix+path)
            q=p.locator('#library-search')
            q.fill('Java')
            p.locator('[data-scope=articles]').click()
            p.locator('[data-more-results]').click()
            expect(p.locator('#library-results li')).to_have_count(16)
            p.locator('[data-switch-search-language]' if w<700 else '.lang-switch').click()
            expect(p).to_have_url(self.base+('' if prefix else '/zh')+path)
            expect(q).to_have_value('Java')
            expect(q).not_to_be_focused()
            expect(p.locator('[data-scope=articles]')).to_have_attribute('aria-pressed','true')
            expect(p.locator('#library-results li')).to_have_count(16)
            self.assertIsNone(p.evaluate("sessionStorage.getItem('desk:open-article-search')"))
            p.locator('[data-clear-query]').click()
            q.blur()
            p.locator('.lang-switch').click()
            expect(p).to_have_url(self.base+prefix+path)
            expect(q).to_have_value('')
            expect(p.locator('#library-results')).to_be_hidden()
