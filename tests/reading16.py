"""Bilingual chapter, paragraph and parallel-text handoffs."""
import re
import unittest

from playwright.sync_api import expect
import reading_interface


class Reading16(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def switch(self, target):
        self.page.locator('.lang-switch').click()
        expect(self.page).to_have_url(re.compile('^' + re.escape(self.base + target) + r'(#.*)?$'))
        expect(self.page.locator('.type-size')).to_be_visible()

    def test_quote_from_both_parallel_layouts(self):
        p = self.page
        for prefix, slug in [('/zh', '231-kong-yiji'), ('', '121-dongpo-a-name-for-a-little-pavilion'),
                             ('/zh', '13-shouzhudaitu')]:
            with self.subTest(prefix=prefix, slug=slug):
                path = '/reading/' + slug + '/'
                p.goto(self.base + prefix + path)
                p.locator('[data-parallel] summary').click()
                sentence = p.locator('.parallel-copy p').first.evaluate("""el => {
                    const range = new Range();
                    range.selectNodeContents(el);
                    range.setEnd(el.firstChild, 12);
                    getSelection().removeAllRanges();
                    getSelection().addRange(range);
                    return getSelection().toString().trim();
                }""")
                trigger = p.locator('[data-prepare]')
                draft = p.locator('.question-draft textarea')
                trigger.click()
                self.assertIn('> ' + sentence, draft.input_value())
                self.assertIn('英文译文' if prefix else 'Chinese original', draft.input_value())
                self.assertIn(('' if prefix else '/zh') + path, draft.input_value())
                draft.fill('keep this draft')
                p.keyboard.press('Escape')
                p.locator('article h1').evaluate("el=>getSelection().selectAllChildren(el)")
                trigger.click()
                expect(draft).to_have_value('keep this draft')
                expect(p.locator('.question-draft output')).to_contain_text('未能引用' if prefix else 'Could not quote')
                draft.fill('')
                p.keyboard.press('Escape')
                p.evaluate('getSelection().removeAllRanges()')
                trigger.click()
                self.assertNotIn('> ', draft.input_value())
                p.keyboard.press('Escape')

    def test_short_translation_needs_overflow_to_expand(self):
        p = self.page
        p.goto(self.base + '/reading/121-dongpo-a-name-for-a-little-pavilion/')
        p.locator('[data-parallel] summary').click()
        expect(p.locator('.parallel-copy p')).to_be_visible()
        button = p.locator('[data-expand-parallel]')
        expect(button).to_be_hidden()
        p.set_viewport_size({'width': 320, 'height': 170})
        expect(button).to_be_visible()
        p.set_viewport_size({'width': 390, 'height': 844})
        expect(button).to_be_hidden()

    def test_switch_from_parallel_scroll_and_expanded_text(self):
        p = self.page
        path = '/reading/231-kong-yiji/'
        for prefix in ('/zh', ''):
            for expanded in (False, True):
                with self.subTest(prefix=prefix, expanded=expanded):
                    p.goto(self.base + prefix + path)
                    p.locator('[data-parallel] summary').click()
                    copy = p.locator('.parallel-copy')
                    target = copy.locator('p').nth(7)
                    expect(target).to_be_visible()
                    if expanded:
                        p.locator('[data-expand-parallel]').click()
                        target.evaluate("el=>scrollBy(0,el.getBoundingClientRect().top-110)")
                    else:
                        copy.evaluate("el=>el.scrollIntoView({block:'center'})")
                        target.evaluate("""el=>{const box=el.parentElement;
                            box.scrollTop+=el.getBoundingClientRect().top-box.getBoundingClientRect().top}""")
                    snippet = target.inner_text()[:24]
                    self.switch(('' if prefix else '/zh') + path)
                    translated = p.locator('#reading-text > p').filter(has_text=snippet)
                    expect(translated).to_be_in_viewport()
                    expect(p).to_have_url(self.base + ('' if prefix else '/zh') + path)
                    self.switch(prefix + path)
                    expect(p.locator('[data-reading-block="1-8"]')).to_be_in_viewport()

    def test_current_case_supersedes_initial_deep_link(self):
        p = self.page
        path = '/blog/ai-audio-visual-timing/'
        first = '#case-ai-research-2601-03233'
        third = '#case-ai-research-2610-05608'
        p.goto(self.base + '/zh' + path + first)
        self.switch(path)
        expect(p).to_have_url(self.base + path + first)
        p.locator('.prose h2').nth(2).evaluate("el=>scrollBy(0,el.getBoundingClientRect().top-107)")
        self.switch('/zh' + path)
        expect(p).to_have_url(self.base + '/zh' + path + third)
        expect(p.locator('.prose h2').nth(2)).to_be_in_viewport()

    def test_long_chapter_and_translation_only_headings(self):
        p = self.page
        for slug in ('spring-ai-rag-existing-spring-boot', 'streaming-llm-responses-spring-boot-sse',
                     'field-notes-ai-onnx'):
            for prefix in ('/zh', ''):
                with self.subTest(slug=slug, prefix=prefix):
                    path = '/blog/' + slug + '/'
                    p.goto(self.base + prefix + path)
                    prose = p.locator('article .prose')
                    expect(prose.locator('[data-reading-block]').first).to_be_visible()
                    block = prose.evaluate("""el=>{
                        const rect=el.getBoundingClientRect();
                        const top=document.querySelector('.site-header').offsetHeight;
                        scrollBy(0,rect.top+rect.height*.47-top-20);
                        return [...el.querySelectorAll('[data-reading-block]')].find(
                            n=>n.getBoundingClientRect().bottom>top+52).dataset.readingBlock;
                    }""")
                    self.switch(('' if prefix else '/zh') + path)
                    expect(prose.locator('[data-reading-block="' + block + '"]')).to_be_in_viewport()
                    self.assertGreater(p.evaluate('scrollY'), 500)

    def test_translated_heading_counts(self):
        p = self.page
        p.set_viewport_size({'width': 320, 'height': 640})
        for path in ('/reading/122-dongpo-gentlemen-in-the-rafters/',
                     '/blog/energy-cloud-workshop-shift-handover/'):
            with self.subTest(path=path):
                p.goto(self.base + '/zh' + path)
                p.locator('.prose > h2').nth(1).evaluate(
                    "el=>scrollBy(0,el.getBoundingClientRect().top-108)")
                self.switch(path)
                if path.startswith('/reading/'):
                    expect(p.locator('[data-reading-approximate]')).to_be_visible()
                else:
                    expect(p.locator('.prose > h2').nth(1)).to_be_in_viewport()
                self.assertGreater(p.evaluate('scrollY'), 200)

    def test_legacy_location_and_approximate_position(self):
        p = self.page
        p.set_viewport_size({'width': 320, 'height': 640})
        path = '/blog/field-notes-ai-onnx/'
        p.goto(self.base + path + '#part-1-5')
        expect(p.locator('.prose h2').nth(1)).to_be_in_viewport()
        p.goto(self.base + '/zh' + path + '#reading-place-1-6-4-999-5000-5000-3500')
        expect(p.locator('[data-reading-approximate]')).to_be_in_viewport()
        expect(p).to_have_url(self.base + '/zh' + path)
        self.assertTrue(p.evaluate('scrollY > 0 && document.documentElement.scrollWidth <= innerWidth'))


if __name__ == '__main__':
    unittest.main()
