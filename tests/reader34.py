"""Bilingual article drafts, display options and reading position on the built site."""
import unittest

from playwright.sync_api import expect
import reading_interface


STORY = '/reading/231-kong-yiji/'
GUIDE = '/blog/spring-ai-rag-existing-spring-boot/'


class Reader34(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    tearDown = reading_interface.ReadingInterface.tearDown

    def setUp(self):
        self.page = self.browser.new_page(is_mobile=True, has_touch=True, reduced_motion='reduce',
                                          viewport={'width': 390, 'height': 844})
        self.addCleanup(self.page.close)
        self.errors = []
        self.page.on('pageerror', lambda err: self.errors.append(str(err)))
        self.page.route('**/api/community/**', lambda r: r.abort())

    def quote(self, length):
        p = self.page
        p.locator('#reading-text > p').first.evaluate("""(el,n)=>{
            const range = document.createRange();
            range.setStart(el.firstChild, 0);
            range.setEnd(el.firstChild, n);
            const selection = getSelection();
            selection.removeAllRanges();
            selection.addRange(range);
        }""", length)
        p.locator('[data-prepare]').click()
        expect(p.locator('.question-draft textarea')).to_be_visible()

    def test_quotation_boundary_and_independent_drafts(self):
        p = self.page
        p.goto(self.base + STORY)
        draft = p.locator('.question-draft textarea')
        count = p.locator('[data-count]').filter(has_text='Selected')
        for n in (349, 350):
            self.quote(n)
            expect(count).to_contain_text(f'Quoted {n}.')
            expect(draft).to_be_editable()
            if n == 350:
                draft.fill('Notes for the exact selection')
            p.keyboard.press('Escape')
        self.quote(351)
        expect(count).to_contain_text('Selected 351 characters')
        expect(draft).not_to_be_editable()
        expect(p.locator('.question-draft [data-copy]')).to_be_disabled()
        p.locator('[data-reselect]').click()
        self.assertEqual(p.evaluate('getSelection().toString().length'), 351)
        self.quote(351)
        p.locator('[data-use]').click()
        expect(count).to_contain_text('Quoted 350.')
        draft.fill('Notes for the longer selection')
        p.keyboard.press('Escape')
        p.locator('article h1').click()
        p.locator('[data-prepare]').click()
        expect(draft).to_have_value('Notes for the longer selection')
        p.locator('[data-drafts]').select_option(index=0)
        expect(draft).to_have_value('Notes for the exact selection')
        p.locator('.question-draft [data-new]').click()
        expect(draft).not_to_have_value('Notes for the exact selection')
        draft.fill('New draft')
        p.once('dialog', lambda dialog: dialog.accept())
        p.locator('[data-discard]').click()
        expect(draft).to_have_value('Notes for the longer selection')
        expect(p.locator('[data-drafts] option')).to_have_count(2)
        p.context.grant_permissions(['clipboard-write', 'clipboard-read'])
        p.locator('.question-draft [data-copy]').click()
        expect(p.locator('.question-draft output')).to_contain_text('Copied')
        p.locator('[data-drafts]').select_option(index=0)
        expect(draft).to_have_value('Notes for the exact selection')
        self.assertEqual(p.evaluate('navigator.clipboard.readText()'), 'Notes for the longer selection')

    def test_multi_paragraph_excerpt(self):
        p = self.page
        p.goto(self.base + '/zh' + STORY)
        p.evaluate("""()=>{
          const nodes=document.querySelectorAll('#reading-text>p');
          const r=new Range();
          r.setStart(nodes[0],0);
          r.setEndAfter(nodes[5]);
          getSelection().removeAllRanges();
          getSelection().addRange(r);
        }""")
        p.locator('[data-prepare]').click()
        expect(p.locator('[data-excerpt]')).to_be_visible()
        p.locator('[data-use]').click()
        expect(p.locator('.question-draft [data-count]')).to_contain_text('引用 350 字')
        expect(p.locator('.question-draft textarea')).to_be_editable()
        self.assertLessEqual(p.evaluate("document.documentElement.scrollWidth"), 390)

    def test_source_link_switches_only_while_reading_sources(self):
        p = self.page
        p.goto(self.base + '/zh' + STORY + '#reading-sources')
        for prefix in ('', '/zh'):
            p.locator('.lang-switch').click()
            expect(p).to_have_url(self.base + prefix + STORY + '#reading-sources')
            expect(p.locator('#reading-sources')).to_have_attribute('open', '')
            expect(p.locator('#reading-sources summary')).to_be_in_viewport()
        p.locator('#reading-text > p').nth(2).evaluate("el=>el.scrollIntoView({block:'center'})")
        p.locator('.lang-switch').click()
        expect(p.locator('html')).to_have_attribute('lang', 'en')
        expect(p.locator('#reading-sources')).not_to_have_attribute('open', '')
        self.assertNotIn('reading-sources', p.url)

    def test_room_rotation(self):
        p = self.page
        for prefix in ('/zh', ''):
            p.goto(self.base + prefix + STORY)
            line = p.locator('#reading-text > p').nth(7)
            for _ in range(2):
                line.evaluate("el=>scrollBy(0,el.getBoundingClientRect().top-122)")
                self.frames()
                for w, h in ((844, 390), (390, 844)):
                    p.set_viewport_size({'width': w, 'height': h})
                    self.frames()
                    expect(line).to_be_in_viewport()
                p.locator('.type-size').click()

    def frames(self):
        self.page.evaluate("()=>new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(()=>done())))")

    def test_focus_size_and_code_view(self):
        p = self.page
        p.context.grant_permissions(['clipboard-write', 'clipboard-read'])
        for prefix, width in (('/zh', 320), ('', 390)):
            p.set_viewport_size({'width': width, 'height': 640})
            p.goto(self.base + prefix + GUIDE)
            p.locator('.focus-reading').click()
            line = p.locator('pre .line').filter(has_text='sessionManagement').first
            box = p.locator('.code-panel').filter(has=line)
            for block in (p.locator('.prose > p').nth(3), line, p.locator('.prose > p').nth(-4)):
                block.evaluate("el=>scrollBy(0,el.getBoundingClientRect().top-75)")
                self.frames()
                p.locator('.type-size').click()
                self.frames()
                expect(block).to_be_in_viewport()
                p.set_viewport_size({'width': 740, 'height': 320})
                self.frames()
                expect(block).to_be_in_viewport()
                p.set_viewport_size({'width': width, 'height': 640})
                self.frames()
            expected = box.locator('code').text_content()
            box.locator('.code-wrap').click()
            expect(box.locator('.code-hint')).to_be_visible()
            self.assertTrue(box.locator('pre').evaluate('el=>el.scrollWidth>el.clientWidth'))
            self.assertLessEqual(p.evaluate('document.documentElement.scrollWidth'), width)
            box.locator('.copy-code').click()
            expect(box.locator('.copy-code')).to_have_text('已复制' if prefix else 'Copied')
            self.assertEqual(p.evaluate('navigator.clipboard.readText()').replace('\r\n', '\n'), expected)
            box.locator('.code-wrap').click()
            expect(box.locator('.code-hint')).to_be_hidden()


if __name__ == '__main__':
    unittest.main()
