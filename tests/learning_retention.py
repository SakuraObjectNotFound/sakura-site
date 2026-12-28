"""Learning progress and per-tab recovery, using a clean local copy of the site."""
import unittest

from playwright.sync_api import expect

import reading_interface


class LearningRetention(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def test_resume_on_first_screen_and_completed_course(self):
        page = self.page
        link = page.locator('[data-resume-step]')
        page.goto(self.base + '/zh/learn/')
        expect(link).to_be_hidden()
        page.evaluate("""() => {
          localStorage.setItem('sakura:code-steps:v1', JSON.stringify(['java:net-change','java:uptime']));
          localStorage.setItem('sakura:last-path:v1', 'java');
        }""")
        for prefix in ('/zh', ''):
            page.goto(self.base + prefix + '/learn/')
            expect(link).to_have_attribute('href', prefix + '/ai/lab/code/?path=java#first-repeat/java')
            expect(page.locator('[data-resume-title]')).to_contain_text('2/3')
            for width, height in [(320, 568), (390, 844), (1440, 900)]:
                page.set_viewport_size({'width': width, 'height': height})
                expect(link).to_be_in_viewport(ratio=1)
                page.wait_for_function('document.documentElement.scrollWidth <= innerWidth')
            page.locator('.learn-resume button').click()
            expect(page.locator('[data-path-choice=java]')).to_be_focused()
        page.goto(self.base + '/zh/learn/?study=solo#java')
        expect(link).to_be_hidden()
        page.evaluate("""localStorage.setItem('sakura:code-steps:v1',
                        JSON.stringify(['java:net-change','java:uptime','java:first-repeat']))""")
        page.goto(self.base + '/zh/learn/#java')
        expect(link).to_be_hidden()

    def test_reading_and_mail_answers_are_independent(self):
        page = self.page
        route = self.base + '/zh/learn/#ai'
        lab = page.locator('[data-mail-progress]')
        read = page.locator('#ai [data-count]')
        page.goto(self.base + '/zh/blog/ai-prompt-acceptance/#mail-lab')
        page.locator('[data-answer=confirmed]').click()
        page.locator('[data-complete-next]').click()
        page.wait_for_url('**/blog/ai-context-and-examples/**')
        page.goto(route)
        expect(read).to_contain_text('已读 1 / 3')
        expect(lab).to_contain_text('上次答错')
        lab.click()
        page.locator('[data-answer=pending]').click()
        page.goto(route)
        expect(lab).to_contain_text('1/2')
        lab.click()
        expect(page.locator('[data-mail]:visible b')).to_have_text('第二封邮件')
        page.locator('[data-answer=confirmed]').click()
        page.goto(self.base + '/learn/#ai')
        expect(lab).to_contain_text('Lab complete · 2/2')
        lab.click()
        page.once('dialog', lambda d: d.accept())
        page.locator('[data-mail-clear]').click()
        page.goto(route)
        expect(lab).to_contain_text('实验未完成 · 0/2')
        expect(read).to_contain_text('已读 1 / 3')

    def open_java(self, page, task, solo=False):
        path = '/zh/ai/lab/code/?path=java' + ('&study=solo' if solo else '')
        page.goto(self.base + path + '#' + task + '/java')
        editor = page.locator('.cm-content')
        expect(editor).to_be_visible(timeout=16000)
        return editor

    def edit(self, page, source):
        page.locator('.cm-content').click()
        page.keyboard.press('Control+a')
        page.keyboard.insert_text(source)

    def test_java_pass_is_not_a_saved_draft(self):
        page = self.page
        editor = self.open_java(page, 'uptime')
        answer = editor.inner_text().replace('return run;', 'return best;')
        key = 'sakura:code:v1:uptime:java'
        for attempt in range(2):
            self.edit(page, answer)
            page.locator('#lab-run').click()
            expect(page.locator('#lab-code-status')).to_have_text('测试通过 · 代码未保存', timeout=65000)
            expect(page.locator('#lab-next')).to_contain_text('仅继续')
            self.assertIsNone(page.evaluate('k => localStorage.getItem(k)', key))
            if attempt == 0:
                page.reload()
                expect(editor).to_contain_text('return best;')
                page.once('dialog', lambda d: d.accept())
                page.locator('#lab-discard').click()
                expect(editor).to_contain_text('return run;')
        page.locator('#lab-save-next').click()
        page.wait_for_url('**#first-repeat/java')
        self.assertIn('return best;', page.evaluate('k => localStorage.getItem(k)', key))
        self.open_java(page, 'uptime', solo=True)
        expect(editor).not_to_contain_text('return best;')
        self.edit(page, '// solo')
        page.locator('#lab-save').click()
        page.wait_for_function("k => localStorage.getItem(k) === '// solo'", arg=key + ':solo')
        self.assertIn('return best;', page.evaluate('k => localStorage.getItem(k)', key))
        self.open_java(page, 'uptime')
        self.edit(page, '// personal changes')
        page.locator('a.lang-switch').click()
        expect(page.locator('#lab-saved')).to_have_text('Unsaved edits')
        expect(editor).to_contain_text('// personal changes')

    def test_stale_tab_preserves_both_versions(self):
        context = self.browser.new_context(viewport={'width': 390, 'height': 844}, reduced_motion='reduce')
        self.addCleanup(context.close)
        first, other = context.new_page(), context.new_page()
        for page in (first, other):
            page.set_default_timeout(6000)
            page.on('pageerror', lambda err: self.errors.append(str(err)))
        main = self.open_java(first, 'net-change')
        secondary = self.open_java(other, 'net-change')
        key = 'sakura:code:v1:net-change:java'
        self.edit(first, '// A')
        self.edit(other, '// B')
        first.locator('#lab-save').click()
        expect(other.locator('#lab-conflict')).to_be_visible()
        other.locator('#lab-save').click()
        expect(other.locator('#lab-latest')).to_have_text('// A')
        expect(other.locator('#lab-mine')).to_have_text('// B')
        self.assertEqual(first.evaluate('k => localStorage.getItem(k)', key), '// A')
        # Capture the generated copy before Edge opens its native download panel.
        other.evaluate("""() => {
          HTMLAnchorElement.prototype.click = function() {
            window.copy = {name:this.download, url:this.href};
          };
        }""")
        other.locator('#lab-download').click()
        self.assertEqual(other.evaluate('window.copy.name'), 'net-change-copy.java')
        self.assertEqual(other.evaluate('fetch(window.copy.url).then(r => r.text())'), '// B')
        other.reload()
        expect(secondary).to_have_text('// B')
        other.once('dialog', lambda d: d.dismiss())
        other.locator('#lab-overwrite').click()
        self.assertEqual(first.evaluate('k => localStorage.getItem(k)', key), '// A')
        other.once('dialog', lambda d: d.accept())
        other.locator('#lab-overwrite').click()
        expect(first.locator('#lab-conflict')).to_be_visible()
        first.reload()
        expect(main).to_have_text('// A')
        first.once('dialog', lambda d: d.accept())
        first.locator('#lab-accept').click()
        expect(main).to_have_text('// B')
        self.assertTrue(first.evaluate('document.documentElement.scrollWidth <= innerWidth'))
