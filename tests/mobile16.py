"""Mobile article reading, exercise handoff, table scrolling and navigation."""
import unittest

from playwright.sync_api import expect
import reading_interface


SIZES = [(320, 640), (390, 844)]


class Mobile16(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    tearDown = reading_interface.ReadingInterface.tearDown

    def setUp(self):
        self.page = self.browser.new_page(is_mobile=True, has_touch=True, reduced_motion='reduce')
        self.addCleanup(self.page.close)
        self.page.set_default_timeout(6500)
        self.errors = []
        self.page.on('pageerror', lambda err: self.errors.append(str(err)))
        self.page.route('**/api/community/**', lambda route: route.abort())

    def open_article(self, path, width, height):
        self.page.set_viewport_size(dict(width=width, height=height))
        self.page.goto(self.base + path)
        expect(self.page.locator('.article-view .focus-reading')).to_be_visible()

    def in_reading_area(self, element):
        expect(element).to_be_in_viewport()
        bounds = element.evaluate("""el=>{
            const r=el.getBoundingClientRect(), bottom=document.querySelector('.phone-bar');
            return {top:r.top,bottom:r.bottom,header:document.querySelector('.site-header').getBoundingClientRect().bottom,
              footer:bottom?.offsetHeight?bottom.getBoundingClientRect().top:innerHeight};
        }""")
        self.assertGreaterEqual(bounds['top'], bounds['header'] - 1, bounds)
        self.assertLessEqual(bounds['bottom'], bounds['footer'] + 1, bounds)

    def test_article_exercise_switch_keeps_answer_and_feedback_visible(self):
        p = self.page
        for width, height in SIZES:
            for slug in ('ai-shopping-list-wednesday', 'langchain4j-mcp-unfinished-list'):
                path = '/blog/' + slug + '/#article-exercise'
                self.open_article('/zh' + path, width, height)
                box = p.locator('#article-exercise')
                box.locator('label').last.tap()
                for prefix in ('', '/zh'):
                    with self.subTest(width=width, slug=slug, target=prefix):
                        p.locator('.lang-switch').tap()
                        expect(p).to_have_url(self.base + prefix + path)
                        choice = box.locator('input').last
                        expect(choice).to_be_checked()
                        expect(box.locator('output')).to_have_text(choice.get_attribute('data-result'))
                        self.in_reading_area(box.locator('label').last)
                        self.in_reading_area(box.locator('output'))

    def test_last_active_energy_question_precedes_recap(self):
        p = self.page
        path = '/blog/energy-storage-01-duration/'
        for width, height in SIZES:
            self.open_article('/zh' + path + '#energy-check', width, height)
            check = p.locator('#energy-check')
            field = check.locator('input[type=text]')
            for prefix in ('', '/zh'):
                with self.subTest(width=width, target=prefix):
                    recap = p.locator('#energy-recap')
                    if not recap.evaluate('el=>el.open'):
                        recap.locator('summary').tap()
                    if field.is_disabled():
                        check.locator('[data-retry]').tap()
                    field.fill('4')
                    check.locator('button[type=submit]').tap()
                    expect(check.locator('[data-result]')).not_to_be_empty()
                    check.evaluate("el=>scrollBy(0,el.getBoundingClientRect().top-180)")
                    expect(recap).to_be_in_viewport()
                    p.locator('.lang-switch').tap()
                    expect(p).to_have_url(self.base + prefix + path + '#energy-check')
                    expect(field).to_have_value('4')
                    self.in_reading_area(field)
                    self.in_reading_area(check.locator('[data-result]'))

    def test_wide_rank_table_scrolls_without_losing_query(self):
        p = self.page
        for width, height in SIZES:
            for prefix in ('/zh', ''):
                with self.subTest(width=width, prefix=prefix):
                    self.open_article(prefix + '/blog/ai-lab-ranking-by-hand/', width, height)
                    table = p.locator('.prose table').first
                    expect(p.locator('.article-table-hint').first).to_be_visible()
                    expect(table).to_have_attribute('tabindex', '0')
                    metrics = table.evaluate("""table=>{
                        const cell=table.rows[1].cells[0], x=cell.getBoundingClientRect().left;
                        table.scrollLeft=table.scrollWidth;
                        const last=table.rows[1].cells[6].getBoundingClientRect();
                        return {scroll:table.scrollLeft,delta:cell.getBoundingClientRect().left-x,
                          right:last.right,width:Math.min(...[...table.rows[1].cells].slice(1).map(el=>el.clientWidth)),
                          page:document.documentElement.scrollWidth,height:table.clientHeight};
                    }""")
                    self.assertGreater(metrics['scroll'], 0, metrics)
                    self.assertLessEqual(abs(metrics['delta']), 1, metrics)
                    self.assertGreaterEqual(metrics['width'], 65, metrics)
                    self.assertLessEqual(metrics['right'], width, metrics)
                    self.assertLessEqual(metrics['page'], width, metrics)
                    if prefix:
                        self.assertLess(metrics['height'], 470, metrics)

    def test_role_words_are_not_split(self):
        for width, height in SIZES:
            for prefix in ('/zh', ''):
                with self.subTest(width=width, prefix=prefix):
                    self.open_article(prefix + '/blog/ai-joint-review/', width, height)
                    role = self.page.locator('.prose table').first.locator('tbody tr:last-child td:first-child')
                    expect(role).to_have_text('工程' if prefix else 'Engineering')
                    lines = role.evaluate("""el=>{
                        const range=new Range(); range.selectNodeContents(el);
                        return new Set([...range.getClientRects()].map(rect=>rect.top)).size;
                    }""")
                    self.assertEqual(lines, 1)
                    self.assertTrue(self.page.evaluate('document.documentElement.scrollWidth <= innerWidth'))

    def test_focus_toolbar_and_mobile_contents(self):
        p = self.page
        for width, height in SIZES:
            for prefix in ('/zh', ''):
                with self.subTest(width=width, prefix=prefix):
                    self.open_article(prefix + '/blog/ai-onnx-flatten-axis1/', width, height)
                    toc = p.locator('.post-mobile-toc')
                    summary = toc.locator('summary')
                    bounds = summary.bounding_box()
                    self.assertGreaterEqual(bounds['height'], 44)
                    summary.tap(position={'x': bounds['width'] - 4, 'y': 4})
                    toc.locator('.toc a').nth(6).tap()
                    expect(toc).not_to_have_attribute('open', '')
                    current = p.locator('.prose h2, .prose h3').nth(6)
                    expect(current).to_be_focused()
                    self.in_reading_area(current)
                    bar = p.locator('.article-view')
                    focus = bar.locator('.focus-reading')
                    heading = p.locator('.prose h2').nth(2)
                    for large in (False, True):
                        size = bar.locator('.type-size')
                        if size.get_attribute('aria-pressed') != str(large).lower():
                            size.tap()
                        focus.tap()
                        expect(focus).to_have_attribute('aria-pressed', 'true')
                        heading.evaluate("el=>el.scrollIntoView({block:'start'})")
                        rect = bar.bounding_box()
                        self.assertLessEqual(rect['x'], 1)
                        self.assertGreaterEqual(rect['width'], width - 1)
                        self.assertGreaterEqual(rect['height'], 44)
                        self.assertTrue(focus.evaluate("""el=>{const rect=el.getBoundingClientRect();
                            return el.contains(document.elementFromPoint(rect.left+8,rect.top+8))}"""))
                        self.assertGreaterEqual(heading.bounding_box()['y'], rect['y'] + rect['height'] - 1)
                        focus.tap()
                        expect(focus).to_have_attribute('aria-pressed', 'false')
                        # A reduced-motion header transition can still shift text after first paint.
                        p.locator('.post-header').evaluate("""async el=>{
                            await Promise.allSettled(el.getAnimations().map(animation=>animation.finished));
                            await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
                        }""")
                        self.in_reading_area(heading)


if __name__ == '__main__':
    unittest.main()
