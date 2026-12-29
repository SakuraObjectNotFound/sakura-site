"""Shopping-list and MCP exercises embedded in the December 29 articles."""
import re
import unittest

from playwright.sync_api import expect
import reading_interface


SHOPPING = 'ai-shopping-list-wednesday'
MCP = 'langchain4j-mcp-unfinished-list'
DEFAULTS = {SHOPPING: 1, MCP: 0}
LABELS = {
    SHOPPING: {
        '/zh': ['原计划', '取消周三', '取消周三和蛋糕'],
        '': ['All 3 lunches', 'Skip Wednesday', 'Skip Wednesday and the cake'],
    },
    MCP: {
        '/zh': ['超时', '空的末页', '有续借工具'],
        '': ['Timeout', 'Empty final page', 'Renewal listed'],
    },
}
# Eggs needed and available, shortfall and cartons (if needed), tomatoes and cucumbers.
GROCERIES = [(6, 3, 3, 1, 2, 1), (4, 3, 1, 1, 1, 1), (4, 5, 1, 1)]
TOOL_RESULTS = [
    ('incomplete', '第二次请求超时，可以重试。', 'Page two timed out. Offer a retry.'),
    ('not listed', '清单已取完，没有续借工具。', 'The complete list has no renewal tool.'),
    ('listed', '清单列出了续借工具，借阅资格仍需核查。',
     'The tool is listed. Eligibility still needs checking.'),
]


class ArticleDec29(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def check_result(self, slug, prefix, index):
        box = self.page.locator('[data-article-exercise]')
        expect(box.locator('input[type=radio]:checked')).to_have_count(1)
        expect(box.locator('input[type=radio]').nth(index)).to_be_checked()
        output = box.locator('output')
        expect(output).to_be_visible()
        if slug == SHOPPING:
            expect(output).to_contain_text('黄瓜' if prefix else 'cucumber')
            numbers = tuple(map(int, re.findall(r'\d+', output.inner_text())))
            self.assertEqual(numbers, GROCERIES[index])
            if index == 2:
                expect(output).to_contain_text('把鸡蛋放回去' if prefix else 'put the carton back')
        else:
            status, zh, en = TOOL_RESULTS[index]
            expect(output).to_have_text(f'{status} · {zh if prefix else en}')
        self.assertTrue(self.page.evaluate('document.documentElement.scrollWidth <= innerWidth'))

    def test_inline_choices_and_keyboard(self):
        for width in (320, 390, 1440):
            self.page.set_viewport_size({'width': width, 'height': 840})
            for slug, default in DEFAULTS.items():
                for prefix in ('/zh', ''):
                    with self.subTest(width=width, slug=slug, prefix=prefix):
                        self.page.goto(f'{self.base}{prefix}/blog/{slug}/')
                        box = self.page.locator('article .prose [data-article-exercise]')
                        expect(box).to_be_visible()
                        # The next paragraph must follow the exercise, even with a table wrapper.
                        self.assertTrue(box.evaluate("""box => {
                            const nodes = [...box.closest('.prose').querySelectorAll(
                                'table, p, [data-article-exercise]')];
                            const lastTable = nodes.filter(node => node.matches('table')).at(-1);
                            return !!lastTable && nodes[nodes.indexOf(lastTable) + 1] === box;
                        }"""))
                        labels = box.locator('label')
                        radios = box.locator('input[type=radio]')
                        expect(labels).to_have_text(LABELS[slug][prefix])
                        expect(radios).to_have_count(3)
                        self.check_result(slug, prefix, default)
                        for index in range(3):
                            labels.nth(index).click()
                            self.check_result(slug, prefix, index)
                        radios.nth(2).focus()
                        for index in range(1, default - 1, -1):
                            self.page.keyboard.press('ArrowLeft')
                            expect(radios.nth(index)).to_be_focused()
                            self.check_result(slug, prefix, index)

    def test_language_switch_keeps_choice_and_translates_result(self):
        for width in (320, 390, 1440):
            self.page.set_viewport_size({'width': width, 'height': 840})
            for slug, default in DEFAULTS.items():
                with self.subTest(width=width, slug=slug):
                    path = f'/blog/{slug}/'
                    self.page.goto(self.base + '/zh' + path + '#article-exercise')
                    box = self.page.locator('[data-article-exercise]')
                    expect(box).to_be_in_viewport()
                    for prefix, selector, index in [
                        ('', 'article a[data-language-switch]', 2),
                        ('/zh', '.lang-switch', 1 - default),
                    ]:
                        box.locator('label').nth(index).click()
                        self.page.locator(selector).click()
                        target = re.escape(self.base + prefix + path)
                        expect(self.page).to_have_url(re.compile('^' + target + r'(?:[?#].*)?$'))
                        expect(box.locator('label')).to_have_text(LABELS[slug][prefix])
                        self.check_result(slug, prefix, index)


if __name__ == '__main__':
    unittest.main()
