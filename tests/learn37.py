"""Exercise recovery and continuity on the bilingual learning pages."""
import unittest

from playwright.sync_api import expect
import reading_interface


class Learn37(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def tabs(self):
        context = self.browser.new_context(viewport={'width':390, 'height':844}, reduced_motion='reduce')
        self.addCleanup(context.close)
        context.route('**/api/community/**', lambda r:r.abort())
        pages = context.new_page(), context.new_page()
        for p in pages:
            p.on('pageerror', lambda e:self.errors.append(str(e)))
        return pages

    def replace_code(self, p, text):
        expect(p.locator('.cm-content')).to_be_visible(timeout=18000)
        p.locator('.cm-content').click()
        p.keyboard.press('Control+a')
        p.keyboard.insert_text(text)

    def test_search_sample_privacy_and_language(self):
        p=self.page
        leaked=[]
        def check(r):
            if 'q=' in r.url or 'q=' in r.headers.get('referer',''):
                leaked.append(r.resource_type)
        p.on('request',check)
        p.goto(self.base+'/zh/labs/java-api/')
        query=p.locator('[data-query]')
        rows=p.locator('[data-picks] .lab-row')
        query.fill('StringUtils')
        p.locator('#samples [data-next]').click()
        expect(rows).to_have_count(18)
        for language in ('en','zh-CN'):
            p.locator('.lang-switch').click()
            expect(query).to_have_value('StringUtils')
            expect(rows).to_have_count(18)
            self.assertTrue(p.evaluate('document.documentElement.lang').startswith(language[:2]))
            expect(p.locator('#samples [data-next]')).to_be_focused()
        rows.first.locator('a').last.click()
        expect(p.locator('[data-results] h3')).to_have_count(2)
        expect(query).to_have_value('StringUtils')
        self.assertNotIn('q=',p.url)
        p.locator('[data-group]').select_option('StringUtils')
        p.locator('[data-month]').select_option('2026-12')
        p.locator('.lang-switch').click()
        expect(p.locator('[data-group]')).to_have_value('StringUtils')
        expect(p.locator('[data-month]')).to_have_value('2026-12')
        expect(p.locator('[data-month]')).to_be_focused()
        p.locator('[data-clear]').click()
        p.reload()
        expect(rows).to_have_count(6)
        expect(query).to_have_value('')
        self.assertEqual(leaked,[])
        p.remove_listener('request',check)
        p.goto(self.base+'/labs/java-api/?q=StringUtils')
        expect(query).to_have_value('StringUtils')
        self.assertNotIn('q=',p.url)
        p.locator('[data-clear]').click()
        p.locator('.lang-switch').click()
        expect(rows).to_have_count(6)
        expect(query).to_have_value('')

    def test_compare_preserves_estimate(self):
        p=self.page
        p.goto(self.base+'/zh/labs/ai-catalog/?case=ai-catalog-2026-02-alibaba-qvq-max')
        form=p.locator('[data-cost]')
        calls=form.locator('input').last
        cost=form.locator('output')
        calls.fill('100')
        expect(cost).to_contain_text('1.46304')
        p.locator('[data-picks] .lab-row > a').first.click()
        expect(calls).to_have_value('100')
        expect(cost).to_contain_text('A USD 1.46304')
        calls.fill('300')
        p.locator('.lang-switch').click()
        expect(cost).to_contain_text('A USD 4.38912')
        p.locator('p[data-primary] a').click()
        expect(calls).to_have_value('300')
        expect(cost).to_have_text('≈ USD 4.38912')
        p.reload()
        expect(calls).to_have_value('300')
        form.locator('[type=reset]').click()
        expect(calls).to_have_value('1')

    def test_repeat_mail_and_switch_current_message(self):
        p=self.page
        p.set_viewport_size({'width':320,'height':568})
        path='/blog/ai-prompt-acceptance/#mail-lab'
        p.goto(self.base+'/zh'+path)
        p.locator('#mail-lab [data-switch]').click()
        msg=p.locator('[data-mail]:visible b')
        score=p.locator('[data-mail-score]')
        for label in ('Email 2','第二封邮件'):
            p.locator('.lang-switch').click()
            expect(msg).to_have_text(label)
            expect(score).to_contain_text('0/2')
        p.locator('[data-answer=confirmed]').click()
        p.locator('#mail-lab [data-switch]').click()
        p.locator('[data-answer=pending]').click()
        expect(score).to_contain_text('2/2')
        p.goto(self.base+'/learn/#ai')
        p.locator('[data-mail-progress]').click()
        expect(msg).to_have_text('Email 1')
        p.locator('[data-answer=assigned]').click()
        expect(score).to_contain_text('2/2')
        expect(score).to_contain_text('Review')
        p.reload()
        expect(score).to_contain_text('2/2')
        p.locator('.lang-switch').click()
        expect(score).to_contain_text('待复习')
        p.locator('[data-answer=pending]').click()
        expect(score).not_to_contain_text('待复习')
        p.once('dialog',lambda d:d.accept())
        p.locator('[data-mail-clear]').click()
        expect(score).to_contain_text('0/2')

    def test_guard_when_temporary_code_is_unavailable(self):
        p=self.page
        p.add_init_script("""const write=Storage.prototype.setItem;
          Storage.prototype.setItem=function(k,v){
            if (k.startsWith('sakura:tab-code:') || (!window.allowSave && k.startsWith('sakura:code:')))
              throw new DOMException('full','QuotaExceededError');
            return write.call(this,k,v);
          }""")
        path='/ai/lab/code/#scratch/py'
        p.goto(self.base+'/zh'+path)
        source='print(123456789)'
        self.replace_code(p,source)
        p.locator('.lang-switch').click()
        p.locator('#lab-leave-cancel').click()
        expect(p.locator('.cm-content')).to_have_text(source)
        p.locator('.lang-switch').click()
        with p.expect_download() as save:
            p.locator('#lab-leave-download').click()
        self.assertEqual(save.value.path().read_text(encoding='utf8'),source)
        p.locator('#lab-leave-save').click()
        expect(p.locator('#lab-leave-message')).to_contain_text('保存失败')
        expect(p).to_have_url(self.base+'/zh'+path)
        p.evaluate('window.allowSave=true')
        p.locator('#lab-leave-save').click()
        expect(p).to_have_url(self.base+path)
        expect(p.locator('.cm-content')).to_have_text(source, timeout=18000)
        self.replace_code(p,'print(999)')
        p.locator('#lab-stdin summary').click()
        p.locator('#lab-input').fill('one line')
        p.locator('.lang-switch').click()
        p.locator('#lab-leave-drop').click()
        p.locator('#lab-switch-keep').click()
        expect(p).to_have_url(self.base+'/zh'+path)
        expect(p.locator('.cm-content')).to_have_text(source,timeout=18000)
        expect(p.locator('#lab-input')).to_have_value('one line')

    def test_bank_cleared_in_another_tab(self):
        p,q=self.tabs()
        p.goto(self.base+'/zh/ai/lab/code/#net-change/js')
        self.replace_code(p,'function solve(values){return values.reduce((a,b)=>a+b,0)}')
        p.locator('#lab-run').click()
        expect(p.locator('#lab-progress-status')).to_contain_text('已保存',timeout=18000)
        q.goto(self.base+'/ai/lab/algorithms/')
        q.once('dialog',lambda d:d.accept())
        q.locator('#bank-clear').click()
        expect(p.locator('#lab-progress')).to_contain_text('0 / 316')
        expect(p.locator('#lab-progress-status')).to_contain_text('清除')
        expect(p.locator('#lab-save-next')).to_have_text('仅保存代码')
        p.locator('#lab-save-next').click()
        expect(p.locator('#lab-code-status')).to_contain_text('已保存')
        expect(p.locator('#lab-progress')).to_contain_text('0 / 316')
        p.locator('#lab-run').click()
        expect(p.locator('#lab-progress')).to_contain_text('1 / 316')
        expect(p.locator('#lab-progress-status')).to_contain_text('已保存')

    def test_tracker_conflicts_and_clear(self):
        p,q=self.tabs()
        for page,lang in [(p,'/zh'),(q,'')]:
            page.route('**/api/codex-reset',lambda route:route.abort())
            page.goto(self.base+lang+'/ai/codex-reset/')
        a,b=p.locator('.window').first,q.locator('.window').first
        a.locator('[data-start]').click()
        p.locator('.window').last.locator('[data-start]').click()
        expect(b.locator('[data-clear]')).to_be_visible()
        b.locator('[data-clear]').click()
        expect(a.locator('[data-clock]')).to_have_text('—')
        expect(a.locator('[data-ics]')).to_be_hidden()
        expect(p.locator('.window').last.locator('[data-ics]')).to_be_visible()
        a.locator('[data-start]').click()
        used=a.locator('input[type=number]')
        used.fill('83')
        b.locator('[data-clear]').click()
        expect(a.locator('[data-change]')).to_be_visible()
        expect(used).to_have_value('83')
        expect(a.locator('[data-ics]')).to_be_hidden()
        p.once('dialog',lambda d:d.dismiss())
        a.locator('button[type=submit]').click()
        expect(b.locator('[data-clock]')).to_have_text('—')
        p.once('dialog',lambda d:d.accept())
        a.locator('button[type=submit]').click()
        expect(b.locator('input[type=number]')).to_have_value('83')
        expect(a.locator('[data-change]')).to_be_hidden()

    def test_landscape_editor(self):
        p=self.page
        p.set_viewport_size({'width':740,'height':320})
        for prefix in ('/zh',''):
            p.goto(self.base+prefix+'/ai/lab/code/?path=java#uptime/java')
            expect(p.locator('.cm-content')).to_be_visible(timeout=18000)
            p.locator('#lab-go-code').click()
            expect(p.locator('#lab-exit-focus')).to_be_visible()
            expect(p.locator('.phone-bar')).to_be_hidden()
            expect(p.locator('#lab-run')).to_be_in_viewport(ratio=1)
            expect(p.locator('.cm-line').nth(3)).to_be_in_viewport(ratio=1)
            p.locator('#lab-exit-focus').click()
            expect(p.locator('.phone-bar')).to_be_visible()
            p.locator('[data-jump=problem]').click()
            expect(p.locator('#lab-go-code')).to_be_in_viewport()
