"""Bilingual learning feedback, recovery, and independent tabs."""
import unittest

from playwright.sync_api import expect
import reading_interface


class Learn33(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def tabs(self):
        ctx = self.browser.new_context(viewport={'width':390,'height':844}, reduced_motion='reduce')
        self.addCleanup(ctx.close)
        ctx.route('**/api/community/**',lambda r:r.abort())
        pages = ctx.new_page(),ctx.new_page()
        for p in pages:
            p.on('pageerror',lambda e:self.errors.append(str(e)))
        return pages

    def test_changed_quiz_answer_invalidates_feedback(self):
        p=self.page
        for prefix in ('/zh',''):
            p.goto(self.base+prefix+'/ai/lab/')
            details=p.locator('.practice details')
            expect(details).to_have_count(3)
            for row in details.all():
                row.locator('summary').click()
                form=row.locator('[data-quiz]')
                choices=form.locator('input')
                right=int(form.get_attribute('data-correct'))
                wrong=(right+1)%choices.count()
                note=form.locator('output')
                button=form.locator('[data-check]')
                choices.nth(right).check()
                button.click()
                expect(note).to_contain_text(form.get_attribute('data-right'))
                choices.nth(wrong).check()
                expect(note).to_contain_text('重新核对' if prefix else 'Check again')
                button.click()
                expect(note).to_have_text(form.get_attribute('data-retry'))
                choices.nth(right).check()
                expect(note).to_contain_text('重新核对' if prefix else 'Check again')
                button.click()
                expect(note).to_contain_text(form.get_attribute('data-right'))

    def test_role_storage_write_and_removal_retry(self):
        p=self.page
        p.add_init_script("""for(const method of ['setItem','removeItem']){
          const old=Storage.prototype[method];
          Storage.prototype[method]=function(k,...args){
            if(window.block && k.startsWith('sakura:ai-role:'))throw new DOMException('full','QuotaExceededError');
            return old.call(this,k,...args);
          }
        }""")
        p.goto(self.base+'/zh/ai/roles/')
        p.locator('.practice summary').last.click()
        box=p.locator('[data-milestone=product-owner-1]')
        status=p.locator('[data-role-status]')
        retry=p.locator('[data-role-retry]')
        for checked in (True,False):
            p.evaluate('window.block=true')
            box.set_checked(checked)
            expect(status).to_contain_text('未保存')
            self.assertEqual(box.is_checked(),checked)
            self.assertFalse(p.evaluate("window.dispatchEvent(new Event('beforeunload',{cancelable:true}))"))
            p.evaluate('window.block=false')
            retry.click()
            expect(retry).to_be_hidden()
            self.assertTrue(p.evaluate("window.dispatchEvent(new Event('beforeunload',{cancelable:true}))"))
            p.reload()
            expect(status).to_contain_text('同步')
            self.assertEqual(box.is_checked(),checked)
            if not p.locator('.practice details[open]').count():
                p.locator('.practice summary').last.click()

    def test_role_sync_leaves_other_sections_alone(self):
        p,q=self.tabs()
        for page,prefix in [(p,'/zh'),(q,'')]:
            page.goto(self.base+prefix+'/ai/roles/')
            page.locator('.practice summary').last.click()
        first='[data-milestone=product-owner-0]'
        other='[data-milestone=product-owner-1]'
        p.locator(first).check()
        expect(q.locator(first)).to_be_checked()
        q.locator(other).check()
        expect(p.locator(other)).to_be_checked()
        q.locator(first).uncheck()
        expect(p.locator(first)).not_to_be_checked()
        expect(p.locator(other)).to_be_checked()
        expect(p.locator('.practice details[open]')).to_have_count(1)

    def test_tracker_calendar_uses_current_values(self):
        p=self.page
        p.route('**/api/codex-reset',lambda r:r.abort())
        for prefix in ('/zh',''):
            p.goto(self.base+prefix+'/ai/codex-reset/')
            f=p.locator('.window').first
            f.locator('[data-start]').click()
            date=f.locator('input').first
            used=f.locator('input').last
            export=f.locator('[data-ics]')
            target,stamp=p.evaluate("""()=>{
                const d=new Date(Date.now()+7200000);
                d.setSeconds(0,0);
                return [new Date(+d-d.getTimezoneOffset()*60000).toISOString().slice(0,16),
                        d.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z'];
            }""")
            date.fill(target)
            used.fill('10')
            expect(f.locator('[data-advice]')).to_contain_text('未保存' if prefix else 'Unsaved')
            expect(f.locator('.compare label span').first).to_have_text('10%')
            date.fill('')
            expect(export).to_be_hidden()
            date.fill(target)
            with p.expect_download() as download:
                export.click()
            self.assertIn('DTSTART:'+stamp,download.value.path().read_text(encoding='utf8'))
            p.reload()
            expect(date).to_have_value(target)
            expect(used).to_have_value('10')

    def test_estimate_handoff_failure_allows_cancel(self):
        p=self.page
        p.add_init_script("""const store=Storage.prototype.setItem;
            Storage.prototype.setItem=function(k,v){
              if(this===sessionStorage)throw new DOMException('full','QuotaExceededError');
              return store.call(this,k,v);
            }""")
        url=self.base+'/labs/ai-catalog/?case=ai-catalog-2026-02-alibaba-qvq-max'
        p.goto(url)
        form=p.locator('[data-cost]')
        count=form.locator('input').last
        count.fill('100')
        compare=p.locator('.lab-row > a').first
        for trigger in [compare,p.locator('.lang-switch')]:
            p.once('dialog',lambda d:d.dismiss())
            trigger.click()
            expect(p).to_have_url(url)
            expect(count).to_have_value('100')
            expect(form.locator('output')).to_contain_text('1.46304')
        p.once('dialog',lambda d:d.accept())
        compare.click()
        expect(form.locator('output')).to_contain_text('1 request ·')
        expect(count).to_have_value('1')
        count.fill('300')
        p.once('dialog',lambda d:d.dismiss())
        p.locator('.lang-switch').click()
        expect(count).to_have_value('300')
        self.assertNotIn('300',p.url)

    def test_active_mail_is_stable_when_other_tab_answers(self):
        p,q=self.tabs()
        for page,prefix in [(p,'/zh'),(q,'')]:
            page.goto(self.base+prefix+'/blog/ai-prompt-acceptance/#mail-lab')
        p.locator('#mail-lab [data-switch]').click()
        msg=p.locator('[data-mail]:visible b')
        score=p.locator('[data-mail-score]')
        q.locator('[data-answer=confirmed]').click()
        expect(score).to_contain_text('答错')
        expect(msg).to_have_text('第二封邮件')
        q.locator('[data-answer=pending]').click()
        expect(score).to_contain_text('1/2')
        p.locator('[data-answer=confirmed]').click()
        expect(q.locator('[data-mail-score]')).to_contain_text('2/2')
        expect(q.locator('[data-mail]:visible b')).to_have_text('Email 1')
        q.locator('[data-answer=assigned]').click()
        expect(score).to_contain_text('待复习')
        expect(msg).to_have_text('第二封邮件')
        q.once('dialog',lambda d:d.accept())
        q.locator('[data-mail-clear]').click()
        expect(score).to_contain_text('0/2')
        expect(msg).to_have_text('第二封邮件')

    def test_return_to_filtered_draft_and_deleted_item(self):
        p=self.page
        p.goto(self.base+'/zh/account/#shelf')
        p.evaluate("""for(const id of ['net-change','uptime','first-repeat'])
            localStorage.setItem('sakura:code:v1:'+id+':java:solo','// '+id)""")
        p.reload()
        query=p.locator('[data-shelf-query]')
        sel=p.locator('[data-shelf-type]')
        rows=p.locator('[data-shelf-list] li')
        sel.select_option('solo')
        query.fill('002')
        expect(rows).to_have_count(1)
        for delete in (False,True):
            rows.first.locator('a').click()
            expect(p.locator('#lab-solo')).to_be_visible()
            self.assertNotIn('002',p.url)
            if delete:
                p.evaluate("localStorage.removeItem('sakura:code:v1:uptime:java:solo')")
            p.go_back()
            expect(query).to_have_value('002')
            expect(sel).to_have_value('solo')
            self.assertNotIn('002',p.url)
            if not delete:
                expect(rows).to_have_count(1)
                expect(rows.locator('a')).to_be_focused()
            else:
                expect(rows).to_have_count(0)
                expect(p.locator('[data-shelf-message]')).to_contain_text('已删除')
        p.locator('[data-shelf-clear]').click()
        p.reload()
        expect(query).to_have_value('')
        expect(rows).to_have_count(2)

    def test_practice_language_is_independent_of_other_tab(self):
        p,q=self.tabs()
        p.goto(self.base+'/zh/learn/#practice')
        mode=p.locator('[data-practice-language]')
        mode.select_option('java')
        p.locator('#practice [data-solo]').check()
        q.goto(self.base+'/ai/lab/algorithms/')
        bank=q.locator('#bank-mode')
        bank.select_option('ts')
        expect(mode).to_have_value('java')
        p.reload()
        expect(mode).to_have_value('java')
        q.reload()
        expect(bank).to_have_value('ts')
        bank.select_option('py')
        p.locator('.lang-switch').click()
        expect(mode).to_have_value('java')
        p.locator('#practice [data-continue]').click()
        expect(p.locator('#lab-mode')).to_have_value('java')
        expect(p.locator('#lab-solo')).to_be_visible()
        q.reload()
        expect(bank).to_have_value('py')
