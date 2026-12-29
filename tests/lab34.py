"""Check practice handoffs, multi-tab changes and translated diagnostics."""
import unittest

from playwright.sync_api import expect
import reading_interface


class Lab34(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)

    def setUp(self):
        context = self.browser.new_context(viewport={"width": 320, "height": 640}, has_touch=True,
                                           is_mobile=True, reduced_motion="reduce")
        self.addCleanup(context.close)
        context.route("**/api/community/**", lambda r: r.abort())
        self.page = context.new_page()
        self.page.set_default_timeout(6000)

    def test_mail_two_tabs(self):
        p = self.page
        other = p.context.new_page()
        path = '/blog/ai-prompt-acceptance/#mail-lab'
        p.goto(self.base + '/zh' + path)
        other.goto(self.base + path)
        first = p.locator('#mail-lab')
        second = other.locator('#mail-lab')
        first.locator('[data-answer=pending]').click()
        first.locator('[data-mail-next]').click()
        first.locator('[data-answer=confirmed]').click()
        first.locator('[data-switch]').click()
        second.locator('[data-answer=confirmed]').click()
        expect(second.locator('[data-mail-score]')).to_contain_text('Review')
        first.locator('[data-answer=pending]').click()
        expect(second.locator('[role=status]')).to_contain_text('Another tab')
        expect(second.locator('[aria-pressed=true]')).to_have_count(0)
        expect(second.locator('[data-mail-score]')).not_to_contain_text('Review')
        second.locator('[data-answer=assigned]').click()
        expect(first.locator('[role=status]')).to_contain_text('另一页')
        other.once('dialog', lambda dialog: dialog.accept())
        second.locator('[data-mail-clear]').click()
        expect(first.locator('[role=status]')).to_be_empty()
        expect(first.locator('[data-mail-score]')).to_contain_text('0/2')

    def test_quiz_back_and_translate(self):
        p = self.page
        p.goto(self.base + '/zh/ai/lab/#quiz-ranking-by-hand')
        cards = p.locator('.practice details')
        cards.nth(1).locator('summary').click()
        card = cards.last
        card.locator('summary').click()
        card.locator('label').nth(1).click()
        card.locator('button').click()
        expect(p).to_have_url(self.base + '/zh/ai/lab/#quiz-schedule-timezone')
        p.locator('.lang-switch').click()
        expect(p).to_have_url(self.base + '/ai/lab/#quiz-schedule-timezone')
        expect(card.locator('output')).to_contain_text('Correct.')
        expect(card.locator('output')).to_be_in_viewport()
        card.locator('a').click()
        expect(p.locator('article.post')).to_be_visible()
        p.go_back()
        expect(card.locator('a')).to_be_in_viewport()
        expect(card.locator('input').nth(1)).to_be_checked()
        expect(card.locator('output')).to_contain_text('Correct.')
        expect(p.locator('.practice details[open]')).to_have_count(3)
        p.reload()
        expect(p.locator('.practice :checked')).to_have_count(0)

    def test_role_checklist_back(self):
        p = self.page
        p.goto(self.base + '/ai/roles/#role-java-integrator')
        card = p.locator('#role-product-owner')
        card.locator('summary').click()
        card.locator('input').last.check()
        card.locator('a').click()
        expect(p.locator('article.post')).to_be_visible()
        p.go_back()
        expect(card.locator('a')).to_be_in_viewport()
        expect(card.locator('input').last).to_be_checked()

    def test_specific_hints(self):
        p = self.page
        p.goto(self.base + '/zh/ai/lab/')
        for i, wrong in enumerate(((0, 2), (0, 1), (0, 2))):
            card = p.locator('.practice details').nth(i)
            card.locator('summary').click()
            tips = set()
            for j in wrong:
                card.locator('label').nth(j).click()
                card.locator('button').click()
                tip = card.locator('[data-tip]')
                expect(tip).not_to_be_empty()
                tips.add(tip.inner_text())
            self.assertEqual(len(tips), 2)
        p.locator('.lang-switch').click()
        expect(card.locator('[data-tip]')).to_contain_text('midnights')
        card.locator('label').nth(1).click()
        expect(card.locator('[data-tip]')).to_be_empty()

    def test_lab_wait_retry(self):
        p = self.page
        def offline(route):
            if route.request.resource_type == 'script':
                route.abort()
            else:
                route.fallback()
        p.route('**/*', offline)
        p.goto(self.base + '/zh/ai/lab/code/#field-check')
        expect(p.locator('[data-lab-wait]')).to_be_visible()
        expect(p.locator('#lab-goal')).to_be_hidden()
        expect(p.locator('#lab-source')).to_be_hidden()
        p.unroute('**/*', offline)
        retry = p.locator('[data-lab-wait] button')
        expect(retry).to_be_visible(timeout=12000)
        retry.click()
        expect(p.locator('#lab-task')).to_have_value('field-check')
        expect(p.locator('#lab-goal')).to_be_visible()
        expect(p.locator('[data-result-return]')).to_have_count(0)

    def test_field_check_result_and_return(self):
        p = self.page
        p.set_viewport_size({'width': 360, 'height': 740})
        path = '/blog/ai-call-summary-audit/'
        p.goto(self.base + '/zh' + path)
        entry = p.locator('article a[href*="#field-check"]').first
        entry.click()
        p.locator('#lab-run').click()
        result = p.locator('#lab-state')
        expect(result).to_contain_text('PENDING', timeout=18000)
        expect(p.locator('[data-result-return]')).to_be_in_viewport()
        p.locator('.lang-switch').click()
        expect(result).to_contain_text('Line 2')
        expect(result).to_contain_text('PENDING')
        expect(result).to_contain_text('MISSING')
        expect(result).to_be_in_viewport()
        expect(p.locator('#lab-progress')).to_contain_text('0 / 17')
        p.locator('[data-result-return]').click()
        expect(p).to_have_url(self.base + path)
        expect(entry).to_be_focused()

    def test_private_output_and_edit(self):
        p = self.page
        p.goto(self.base + '/ai/lab/code/#field-check')
        editor = p.locator('#lab-editor .cm-content, #lab-source:visible').first
        editor.click()
        p.keyboard.press('Control+a')
        p.keyboard.insert_text('console.log("sample_" + (20 + 22))')
        p.locator('#lab-run').click()
        result = p.locator('#lab-state')
        expect(result).to_contain_text('sample_42', timeout=18000)
        p.locator('.lang-switch').click()
        expect(result).to_contain_text('第 1 行')
        expect(p.locator('#lab-result')).not_to_contain_text('sample_42')
        self.assertNotIn('sample_42', p.evaluate('JSON.stringify(sessionStorage) + location.href'))
        editor.click()
        p.keyboard.insert_text(' ')
        expect(result).to_contain_text('过期')


if __name__ == '__main__':
    unittest.main()
