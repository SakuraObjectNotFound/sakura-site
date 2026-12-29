"""Check safe edits and visitor shortcuts in the built bilingual site."""
import unittest

from playwright.sync_api import expect

import reading_interface


class VisitorProtection(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def test_json_original_values(self):
        p = self.page
        p.add_init_script("""Object.defineProperty(navigator,'clipboard',{value:{
          writeText:async text=>{window.copied=text}
        }})""")
        raw = '{"id":9007199254740993,"rate":1,"rate":2,"n":1e400}'
        for prefix in ('/zh', ''):
            p.goto(self.base + prefix + '/tool/')
            p.locator('.detect-tool summary').click()
            p.locator('#detect-example').fill(raw)
            p.locator('[data-detect]').click()
            warning = '重复键' if prefix else 'Duplicate key'
            expect(p.locator('.detect-tool output')).to_contain_text(warning)
            expect(p.locator('.detect-tool pre')).to_contain_text('9007199254740993')
            p.locator('.detect-tool a').click()
            p.locator('#json-input').fill(raw)
            p.wait_for_load_state('load')
            p.locator('#sort-json').click()
            expect(p.locator('#json-output')).to_have_value('')
            expect(p.locator('#json-status')).to_contain_text(warning)
            p.locator('#format-json').click()
            result = p.locator('#json-output').input_value()
            self.assertEqual(''.join(result.split()), raw)
            p.locator('#minify-json').click()
            expect(p.locator('#json-output')).to_have_value(raw)
            p.locator('#copy-json').click()
            self.assertEqual(p.evaluate('window.copied'), raw)
            p.locator('#clear-json').click()
            with p.expect_download() as saved:
                p.locator('[data-json-download=output]').click()
            self.assertEqual(saved.value.path().read_text(encoding='utf8'), raw)
            p.locator('[data-json-continue]').click()

    def test_workbench_cancel_and_download(self):
        p = self.page
        for name in ('diff', 'csv'):
            for prefix in ('/zh', ''):
                p.goto(self.base + prefix + '/tool/' + name + '/')
                original = 'item,count\nsample-29,6'
                revised = 'item,count\nsample-29,19'
                left = p.locator('#wb-input-0')
                left.fill(original)
                if name == 'diff':
                    p.locator('#wb-input-1').fill(revised)
                p.locator('#wb-run').click()
                download = p.locator('#wb-downloads a')
                expect(download).to_be_visible()
                url = download.get_attribute('href')
                for trigger in ('#wb-sample', '#wb-clear', '.lang-switch'):
                    p.locator(trigger).click()
                    p.locator('#wb-cancel').click()
                    expect(left).to_have_value(original)
                    expect(download).to_have_attribute('href', url)
                picker = p.locator('[data-open="0"]')
                picker.set_input_files({'name':'bad.txt','mimeType':'text/plain','buffer':b'\xff'})
                expect(p.locator('#wb-status.wb-error')).to_be_visible()
                expect(download).to_have_attribute('href', url)
                picker.set_input_files({'name':'new.txt','mimeType':'text/plain','buffer':b'new'})
                p.locator('#wb-cancel').click()
                expect(left).to_have_value(original)
                expect(download).to_have_attribute('href', url)
                p.locator('.lang-switch').click()
                with p.expect_download() as saved:
                    p.locator('[data-wb-save="0"]').click()
                self.assertEqual(saved.value.path().read_text(encoding='utf8'), original)
                if name == 'diff':
                    with p.expect_download() as right:
                        p.locator('[data-wb-save="1"]').click()
                    self.assertEqual(right.value.path().read_text(encoding='utf8'), revised)
                with p.expect_download() as output:
                    p.locator('#wb-result').click()
                self.assertIn('sample-29', output.value.path().read_text(encoding='utf8'))
                self.assertNotIn('sample-29',p.evaluate('JSON.stringify([localStorage,sessionStorage,location.href])'))
                p.locator('#wb-confirm').click()
                target = '' if prefix else '/zh'
                expect(p).to_have_url(self.base + target + '/tool/' + name + '/')
                expect(left).to_have_value('')
                p.locator('.lang-switch').click()
                expect(p).to_have_url(self.base + prefix + '/tool/' + name + '/')

    def test_form_view_and_no_transfer(self):
        p = self.page
        p.route('**/api/community/session*',lambda r:r.fulfill(json={'name':None}))
        p.route('**/api/community/config*',lambda r:r.fulfill(json={'emailRequired':True}))
        for source, target, kind in [('/zh','','register'),('','/zh','login')]:
            initial = 'register' if kind=='login' else 'login'
            p.goto(self.base+source+'/account/?view='+initial+'#account')
            p.locator('[data-community-'+kind+'-tab]').click()
            expect(p).to_have_url(self.base+source+'/account/?view='+kind+'#account')
            field = p.locator('[data-community-'+kind+'] [name=username]')
            field.fill('VisitorExample29')
            p.once('dialog',lambda d:d.dismiss())
            p.locator('.lang-switch').click()
            expect(field).to_have_value('VisitorExample29')
            p.once('dialog',lambda d:d.accept())
            p.locator('.lang-switch').click()
            expect(p).to_have_url(self.base+target+'/account/?view='+kind+'#account')
            expect(field).to_be_visible()
            expect(field).to_have_value('')
            self.assertNotIn('VisitorExample29',p.evaluate('JSON.stringify([location.href,history.state,localStorage,sessionStorage])'))

    def test_recent_tools_and_picks(self):
        p=self.page
        p.set_viewport_size({'width':320,'height':568})
        for prefix in ('/zh',''):
            p.goto(self.base+prefix+'/tool/')
            p.evaluate("localStorage.setItem('sakura-toolbox-favorites','[\"json\"]')")
            p.goto(self.base+prefix+'/')
            link=p.locator('[data-recent-work] a').first
            expect(link).to_contain_text('收藏快捷入口' if prefix else 'Favorite shortcut')
            expect(p.locator('.feed-row:visible')).to_have_count(4)
            expect(p.locator('[data-more-feed]:visible')).to_have_count(3)
            self.assertTrue(p.evaluate('document.documentElement.scrollWidth<=innerWidth'))
            for key in ('tech','ai','energy'):
                p.locator('[data-feed='+key+']').click()
                expect(p.locator('[data-more-feed]:visible')).to_have_count(1)
                expect(p.locator('[data-more-feed='+key+']')).to_be_visible()
            p.goto(self.base+prefix+'/tool/csv/')
            p.goto(self.base+prefix+'/')
            expect(link).to_have_attribute('href',prefix+'/tool/csv/')
            expect(link).to_contain_text('重新打开' if prefix else 'Reopen')
            p.goto(self.base+prefix+'/tool/?filter=recent')
            p.once('dialog',lambda dialog: dialog.accept())
            p.locator('#clear-recent').click()
            p.goto(self.base+prefix+'/')
            expect(link).to_have_attribute('href',prefix+'/tool/json/')

    def test_individual_bookmark_undo(self):
        context=self.browser.new_context(viewport={'width':375,'height':810},reduced_motion='reduce')
        self.addCleanup(context.close)
        context.route('**/api/community/session*',lambda r:r.fulfill(json={'name':None}))
        a,b=context.new_page(),context.new_page()
        a.goto(self.base+'/zh/')
        for i in (0,1):
            star=a.locator('.feed-row:visible [data-quick-save]').nth(i)
            star.click()
            expect(star).to_have_attribute('aria-pressed','true')
        b.goto(self.base+'/account/#saved')
        a.goto(self.base+'/zh/account/#saved')
        expect(b.locator('#saved li a')).to_have_count(2)
        target=a.locator('#saved li a').first.get_attribute('href')
        a.locator('#saved li button').first.press('Enter')
        undo=a.locator('#saved .saved-removed button')
        expect(undo).to_be_focused()
        a.locator('#saved li:not(.saved-removed) button').click()
        expect(undo).to_have_count(2)
        expect(b.locator('#saved li a')).to_have_count(0)
        undo.first.click()
        expect(a.locator('#saved li a')).to_have_attribute('href',target)
        expect(b.locator('#saved li a')).to_have_count(1)
        a.reload()
        expect(a.locator('#saved li a')).to_have_attribute('href',target)
