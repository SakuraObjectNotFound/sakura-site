"""Keep a learner's mode, next exercise and local data across entry points."""
import unittest

from playwright.sync_api import expect

import reading_interface


class LearningContinuity(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def editor(self, path):
        page = self.page
        page.goto(self.base + path)
        editor = page.locator('.cm-content')
        expect(editor).to_be_visible(timeout=18000)
        return editor

    def type_code(self, source):
        page = self.page
        page.locator('.cm-content').click()
        page.keyboard.press('Control+a')
        page.keyboard.insert_text(source)

    def save_code(self, source):
        self.type_code(source)
        self.page.locator('#lab-save').click()
        expect(self.page.locator('#lab-saved')).to_contain_text('已保存')

    def test_recent_course_is_consistent_after_starting_at_step_two(self):
        page = self.page
        page.goto(self.base + '/zh/learn/#ai')
        page.locator('#ai [data-step=mail] input').check()
        editor = self.editor('/zh/ai/lab/code/?path=java#uptime/java')
        self.type_code(editor.inner_text().replace('return run;', 'return best;'))
        page.locator('#lab-run').click()
        expect(page.locator('#lab-save-next')).to_be_visible(timeout=65000)
        page.locator('#lab-save-next').click()
        page.wait_for_url('**#first-repeat/java')
        page.goto(self.base + '/zh/learn/?study=solo#coding')
        for prefix in ('/zh', ''):
            target = prefix + '/ai/lab/code/?path=java#first-repeat/java'
            page.goto(self.base + prefix + '/')
            expect(page.locator('[data-recent-work] a').first).to_have_attribute('href', target)
            page.goto(self.base + prefix + '/learn/')
            expect(page.locator('[data-resume-step]')).to_have_attribute('href', target)
            expect(page.locator('#java [data-step=net-change] [data-catch-up]')).to_be_visible()
            expect(page.locator('#java [data-step=first-repeat] [data-catch-up]')).to_be_hidden()

    def test_guided_draft_and_phone_run_shortcut(self):
        page = self.page
        for path, mode in [('java', 'java'), ('coding', 'py')]:
            task = '/ai/lab/code/?path=' + path + '#net-change/' + mode
            self.editor('/zh' + task)
            self.save_code('// preserved')
            for prefix, width in [('/zh', 320), ('', 390)]:
                page.set_viewport_size({'width': width, 'height': 568})
                page.goto(self.base + prefix + '/')
                link = page.locator('[data-recent-list] a').first
                expect(link).to_have_attribute('href', prefix + task)
                link.click()
                jump = page.locator('#lab-go-code')
                expect(jump).to_be_in_viewport(ratio=1)
                expect(page.locator('#lab-version')).to_contain_text('本机稿' if prefix else 'Local draft')
                jump.click()
                expect(page.locator('#lab-run')).to_be_in_viewport(ratio=1)
                expect(page.locator('.cm-content')).to_contain_text('// preserved')
                expect(page.locator('#lab-course')).to_have_attribute('href', prefix + '/learn/#' + path)

    def test_shelf_solo_export_and_scoped_deletion(self):
        page = self.page
        self.editor('/zh/ai/lab/code/?path=java&study=solo#net-change/java')
        self.save_code('// solo-only')
        self.editor('/zh/ai/lab/code/?path=java#net-change/java')
        self.save_code('// standard')
        self.editor('/zh/ai/lab/code/#scratch/py')
        self.save_code('# scratch')
        rows = page.locator('[data-shelf-list] li')
        select = page.locator('[data-shelf-type]')
        for prefix in ('/zh', ''):
            page.goto(self.base + prefix + '/account/#shelf')
            select.select_option('drafts')
            expect(rows).to_have_count(3)
            expect(page.locator('[data-shelf-list]')).not_to_contain_text('solo-only')
            select.select_option('solo')
            expect(rows).to_have_count(1)
            expect(rows.locator('a')).to_have_attribute(
                'href', prefix + '/ai/lab/code/?path=java&study=solo#net-change/java')
        rows.locator('a').click()
        expect(page.locator('#lab-solo')).to_be_visible()
        expect(page.locator('#lab-solution')).to_be_hidden()
        expect(page.locator('.cm-content')).to_have_text('// solo-only')
        page.goto(self.base + '/account/#shelf')
        select.select_option('solo')
        page.evaluate("""() => {
          HTMLAnchorElement.prototype.click = function() {
            window.copy = {name:this.download, url:this.href};
          };
        }""")
        rows.locator('[data-draft-action=export]').click()
        self.assertEqual(page.evaluate('window.copy.name'), 'net-change-solo-copy.java')
        self.assertEqual(page.evaluate('fetch(window.copy.url).then(r => r.text())'), '// solo-only')
        page.once('dialog', lambda dialog: dialog.dismiss())
        rows.locator('[data-draft-action=delete]').click()
        expect(rows).to_have_count(1)
        page.once('dialog', lambda dialog: dialog.accept())
        rows.locator('[data-draft-action=delete]').click()
        expect(rows).to_have_count(0)
        self.assertEqual(page.evaluate("localStorage.getItem('sakura:code:v1:net-change:java')"), '// standard')
        self.assertIsNone(page.evaluate("localStorage.getItem('sakura:code:v1:net-change:java:solo')"))

    def test_quota_failure_allows_retry_or_skip(self):
        page = self.page
        page.add_init_script("""const write = Storage.prototype.setItem;
            Storage.prototype.setItem = function(key, value) {
              if (!window.allowSave && this === localStorage && key === 'sakura:steps:v1')
                throw new DOMException('full','QuotaExceededError');
              write.call(this, key, value);
            }""")
        lesson = self.base + '/zh/blog/ai-prompt-acceptance/'
        page.goto(lesson)
        next_lesson = page.locator('[data-complete-next]')
        next_lesson.click()
        expect(page.locator('[data-read-status]')).to_contain_text('暂存')
        expect(page.locator('[data-lesson-done]')).to_be_checked()
        expect(next_lesson).to_contain_text('仅继续')
        next_lesson.click()
        page.wait_for_url('**/blog/ai-context-and-examples/**')
        page.goto(self.base + '/zh/learn/#ai')
        expect(page.locator('[data-local]')).to_contain_text('暂存')
        expect(page.locator('#ai [data-count]')).to_contain_text('1 / 3')
        page.goto(self.base + '/blog/ai-prompt-acceptance/')
        expect(page.locator('[data-read-retry]')).to_be_visible()
        page.evaluate('window.allowSave = true')
        page.locator('[data-read-retry]').click()
        expect(page.locator('[data-read-retry]')).to_be_hidden()
        self.assertEqual(page.evaluate("JSON.parse(localStorage.getItem('sakura:steps:v1'))"), ['mail'])

    def test_clear_mail_results_in_second_tab(self):
        context = self.browser.new_context(viewport={'width': 390, 'height': 844})
        self.addCleanup(context.close)
        context.set_default_timeout(7000)
        zh, en = context.new_page(), context.new_page()
        zh.goto(self.base + '/zh/blog/ai-prompt-acceptance/#mail-lab')
        zh.locator('[data-lesson-done]').check()
        zh.locator('[data-answer=pending]').click()
        zh.locator('#mail-lab [data-switch]').click()
        zh.locator('[data-answer=confirmed]').click()
        expect(zh.locator('[data-mail-score]')).to_contain_text('2/2')
        en.goto(self.base + '/blog/ai-prompt-acceptance/#mail-lab')
        en.once('dialog', lambda d: d.accept())
        en.locator('[data-mail-clear]').click()
        expect(zh.locator('[data-mail-score]')).to_contain_text('0/2')
        expect(zh.locator('#mail-lab [aria-pressed=true]')).to_have_count(0)
        expect(zh.locator('#mail-lab [role=status]')).to_be_empty()
        expect(zh.locator('[data-lesson-done]')).to_be_checked()

    def test_deleted_draft_on_clean_and_edited_tabs(self):
        context = self.browser.new_context(viewport={'width':390,'height':844}, reduced_motion='reduce')
        self.addCleanup(context.close)
        context.route('**/api/community/**', lambda route: route.abort())
        self.page = p = context.new_page()
        shelf = context.new_page()
        editor = self.editor('/zh/ai/lab/code/?path=java#uptime/java')
        key = 'sakura:code:v1:uptime:java'
        temp = 'sakura:tab-code:v1:uptime:java'
        for dirty in (False, True):
            self.save_code('// old')
            if dirty:
                self.type_code('// new edit')
                p.locator('#lab-task').select_option('net-change')
            shelf.goto(self.base + '/account/#shelf')
            shelf.once('dialog', lambda dialog: dialog.accept())
            shelf.locator('[data-draft-action=delete]').first.click()
            expect(shelf.locator('[data-shelf-list] li')).to_have_count(0)
            if dirty:
                p.wait_for_function('k=>JSON.parse(sessionStorage.getItem(k))?.deleted',arg=temp)
                p.locator('#lab-task').select_option('uptime')
            expect(p.locator('#lab-saved')).to_contain_text('删除')
            self.assertIsNone(p.evaluate('k=>localStorage.getItem(k)', key))
            if not dirty:
                self.assertIsNone(p.evaluate('k=>sessionStorage.getItem(k)', temp))
                p.locator('#lab-task').select_option('net-change')
                p.locator('#lab-task').select_option('uptime')
                p.reload()
                expect(editor).to_contain_text('solve')
                self.assertIsNone(p.evaluate('k=>sessionStorage.getItem(k)', temp))
            else:
                self.assertNotIn('// old', p.evaluate('k=>sessionStorage.getItem(k)', temp))
                p.reload()
                expect(editor).to_have_text('// new edit')
                expect(p.locator('#lab-conflict')).to_be_visible()
                p.locator('#lab-save').click()
                expect(p.locator('#lab-compare')).to_have_attribute('open', '')
                self.assertIsNone(p.evaluate('k=>localStorage.getItem(k)', key))

    def test_retry_course_progress(self):
        p = self.page
        editor = self.editor('/zh/ai/lab/code/?path=java#uptime/java')
        p.evaluate("""() => {
          const write = Storage.prototype.setItem;
          Storage.prototype.setItem = function(key,value) {
            if (!window.okSave && key==='sakura:code-steps:v1') throw new DOMException('full','QuotaExceededError');
            return write.call(this,key,value);
          };
        }""")
        self.type_code(editor.inner_text().replace('return run;', 'return best;'))
        p.locator('#lab-run').click()
        retry = p.locator('#lab-retry-progress')
        expect(retry).to_be_in_viewport(timeout=65000)
        expect(p.locator('#lab-progress-status')).to_contain_text('仅本页')
        p.locator('#lab-save-next').click()
        expect(p.locator('#lab-code-status')).to_contain_text('代码已保存')
        expect(retry).to_be_visible()
        self.assertIsNone(p.evaluate("localStorage.getItem('sakura:next-step:v1:java')"))
        p.evaluate('window.okSave=true')
        retry.click()
        expect(p.locator('#lab-progress-status')).to_contain_text('已保存')
        p.goto(self.base + '/learn/#java')
        expect(p.locator('#java [data-count]')).to_contain_text('1 / 3')
        expect(p.locator('#java [data-continue]')).to_have_attribute('href','/ai/lab/code/?path=java#first-repeat/java')

    def test_solo_discussion_and_shelf_language(self):
        p = self.page
        self.editor('/zh/ai/lab/code/?path=java#net-change/java')
        self.save_code('// regular')
        self.editor('/zh/ai/lab/code/?path=java&study=solo#net-change/java')
        self.save_code('// solo')
        for prefix in ('/zh',''):
            p.goto(self.base + prefix + '/learn/#java')
            p.locator('#java [data-solo]').check()
            p.locator('#java [data-step=net-change] a[href$="#community"]').click()
            p.locator('a[href*="path=java"][href*="net-change/java"]:visible').first.click()
            expect(p.locator('#lab-solo')).to_be_visible()
            expect(p.locator('#lab-solution')).to_be_hidden()
            expect(p.locator('.cm-content')).to_have_text('// solo')
        p.goto(self.base + '/zh/account/#shelf')
        p.locator('[data-shelf-type]').select_option('solo')
        p.locator('[data-shelf-query]').fill('001')
        rows = p.locator('[data-shelf-list] li')
        expect(rows).to_have_count(1)
        for prefix in ('','/zh'):
            p.locator('.lang-switch').click()
            expect(p).to_have_url(self.base + prefix + '/account/#shelf')
            expect(p.locator('[data-shelf-query]')).to_have_value('001')
            expect(p.locator('[data-shelf-type]')).to_have_value('solo')
            expect(rows).to_have_count(1)
            with p.expect_download() as event:
                rows.locator('[data-draft-action=export]').click()
            self.assertEqual(event.value.path().read_text(), '// solo')
        p.locator('[data-shelf-clear]').click()
        expect(rows).to_have_count(2)

    def test_scratch_input_language(self):
        p = self.page
        entry = 'STATION-17\n2026'
        self.editor('/zh/ai/lab/code/#scratch/py')
        self.save_code('print(input())')
        p.locator('#lab-stdin summary').click()
        field = p.locator('#lab-input')
        field.fill(entry)
        p.locator('.lang-switch').click()
        p.locator('#lab-switch-cancel').click()
        expect(field).to_have_value(entry)
        for prefix in ('','/zh'):
            p.locator('.lang-switch').click()
            p.locator('#lab-switch-keep').click()
            expect(p).to_have_url(self.base + prefix + '/ai/lab/code/#scratch/py')
            expect(field).to_have_value(entry)
            self.assertNotIn('STATION-17', p.evaluate("JSON.stringify([localStorage,sessionStorage,location.href])"))
        p.locator('.lang-switch').click()
        p.locator('#lab-switch-drop').click()
        expect(p).to_have_url(self.base + '/ai/lab/code/#scratch/py')
        expect(field).to_have_value('')
        expect(p.locator('.cm-content')).to_have_text('print(input())')

    def test_estimate_and_short_mail(self):
        p = self.page
        p.set_viewport_size({'width':320,'height':568})
        p.goto(self.base + '/zh/labs/ai-catalog/?case=ai-catalog-2026-02-alibaba-qvq-max')
        form = p.locator('[data-cost]')
        for count,total in [('100','1.46304'),('300','4.38912')]:
            form.locator('input').last.fill(count)
            p.locator('.lang-switch').click()
            expect(form.locator('input').last).to_have_value(count)
            expect(form.locator('output')).to_have_text('≈ USD ' + total)
        form.locator('[type=reset]').click()
        expect(form.locator('input').last).to_have_value('1')
        for prefix in ('','/zh'):
            p.goto(self.base + prefix + '/blog/ai-prompt-acceptance/#mail-lab')
            answer = p.locator('[data-answer=pending]')
            expect(answer).to_be_in_viewport(ratio=1)
            self.assertLessEqual(answer.bounding_box()['y'] + answer.bounding_box()['height'],508)
            answer.click()
            follow = p.locator('[data-mail-next]')
            expect(follow).to_be_in_viewport(ratio=1)
            self.assertLessEqual(follow.bounding_box()['y'] + follow.bounding_box()['height'],508)
            follow.click()
            expect(p.locator('[data-mail]:visible b')).to_have_text('第二封邮件' if prefix else 'Email 2')
            p.locator('[data-answer=confirmed]').click()
            expect(p.locator('[data-mail-score]')).to_contain_text('2/2')
            p.once('dialog', lambda dialog: dialog.accept())
            p.locator('[data-mail-clear]').click()
