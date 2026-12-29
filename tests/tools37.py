"""Protect local conversions, cross-language calculators and energy drafts."""
import re
import unittest

from playwright.sync_api import expect
import reading_interface


class ToolContinuity(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def test_lossless_conversions(self):
        p = self.page
        for root in ('/zh', ''):
            p.goto(self.base+root+'/tool/csv/')
            p.select_option('#wb-mode', 'json')
            for text, message in [
                (r'[{"amt":105,"\u0061mt":150}]', '重复字段' if root else 'Duplicate key'),
                ('[{"amt":1e-400}]', '精度' if root else 'precision'),
                ('[{"amt":0.1234567890123456789}]', '精度' if root else 'precision')
            ]:
                p.fill('#wb-input-0', text)
                p.click('#wb-run')
                expect(p.locator('#wb-status')).to_contain_text(message)
                expect(p.locator('#wb-downloads a')).to_have_count(0)
                expect(p.locator('#wb-input-0')).to_have_value(text)
            p.fill('#wb-input-0', '[{"amt":105},{"amt":150}]')
            p.click('#wb-run')
            with p.expect_download() as item:
                p.locator('#wb-downloads a').click()
            self.assertEqual(item.value.path().read_text(encoding='utf-8-sig').splitlines(), ['amt','105','150'])
            p.goto(self.base+root+'/tool/diff/')
            p.select_option('#wb-mode','json')
            p.fill('#wb-input-0','{"amt":105,"amt":150}')
            p.fill('#wb-input-1','{"amt":150}')
            p.click('#wb-run')
            expect(p.locator('#wb-status')).to_contain_text('12')
            p.click('#wb-raw')
            expect(p.locator('#wb-mode')).to_have_value('text')
            expect(p.locator('.wb-new')).to_have_count(1)
            p.select_option('#wb-mode','json')
            for left, right in [('1e-400','0'),('0.1234567890123456789','0.12345678901234568')]:
                p.fill('#wb-input-0',left)
                p.fill('#wb-input-1',right)
                p.click('#wb-run')
                expect(p.locator('.wb-new')).to_have_count(1)
            p.fill('#wb-input-0','{"a":1.00,"b":10}')
            p.fill('#wb-input-1','{"b":1e1,"a":1}')
            p.click('#wb-run')
            expect(p.locator('#wb-status')).to_contain_text('内容相同' if root else 'No differences')

    def test_tool_file_and_language_guards(self):
        p=self.page
        for root in ('/zh',''):
            dest='' if root else '/zh'
            p.goto(self.base+root+'/tool/batch-replace/')
            p.fill('#k-text','10:30 review meeting')
            p.fill('#k-rules','10:30 => 11:00')
            p.click('#kit-run')
            result=p.locator('#kit-downloads a')
            expect(result).to_be_visible()
            link=result.get_attribute('href')
            def choose(data):
                with p.expect_file_chooser() as files:
                    p.locator('[data-import]').first.click()
                files.value.set_files({'name':'new.txt','mimeType':'text/plain','buffer':data})
            choose(b'\xff')
            expect(p.locator('.kit-message.error')).to_be_visible()
            expect(result).to_have_attribute('href',link)
            choose(b'New file')
            with p.expect_download() as src:
                p.locator('#guard-files a').first.click()
            self.assertEqual(src.value.path().read_text(encoding='utf8'),'10:30 review meeting')
            with p.expect_download() as out:
                p.locator('#guard-files a').last.click()
            self.assertIn('11:00 review meeting',out.value.path().read_text(encoding='utf8'))
            p.click('#guard-cancel')
            for selector in ('#kit-clear','.lang-switch'):
                p.click(selector)
                p.click('#guard-cancel')
                expect(p.locator('#k-text')).to_have_value('10:30 review meeting')
                expect(result).to_have_attribute('href',link)
            choose(b'New file')
            p.click('#guard-proceed')
            expect(p.locator('#k-text')).to_have_value('New file')
            expect(p.locator('#k-rules')).to_have_value('10:30 => 11:00')
            expect(result).to_have_count(0)
            p.click('.lang-switch')
            p.click('#guard-proceed')
            expect(p).to_have_url(self.base+dest+'/tool/batch-replace/')
            expect(p.locator('#k-text')).to_have_value('')

    def test_lab_hidden_input(self):
        p=self.page
        p.set_viewport_size({'width':320,'height':568})
        for root in ('/zh',''):
            p.goto(self.base+root+'/tool/lab/#text')
            p.fill('#text-input','Audit line 1\nAudit line 2')
            p.click('#clear-text')
            p.click('#guard-cancel')
            p.click('#tab-regex')
            p.click('.lang-switch')
            with p.expect_download() as saved:
                p.locator('#guard-files a').first.click()
            self.assertIn('Audit line 1\nAudit line 2',saved.value.path().read_text(encoding='utf8'))
            p.click('#guard-cancel')
            p.click('#tab-text')
            expect(p.locator('#text-input')).to_have_value('Audit line 1\nAudit line 2')
            p.click('#clear-text')
            p.click('#guard-proceed')
            expect(p.locator('#text-input')).to_have_value('')
            self.assertNotIn('Audit line',p.evaluate('JSON.stringify([location.href,localStorage,sessionStorage])'))

    def test_inactive_calculation_and_basis(self):
        p=self.page
        for root in ('/zh',''):
            dest='' if root else '/zh'
            p.goto(self.base+root+'/tool/energy/#integrate')
            picker=p.locator('.compact select')
            data=p.locator('[data-engine=integrate]')
            data.locator('textarea').fill('15, 120\n30, 90')
            data.locator('[data-pin]').click()
            picker.select_option('runtime')
            box=p.locator('[data-engine=runtime]')
            basis=box.locator('[data-basis]')
            first=box.locator('input').first
            first.fill('250')
            basis.select_option('ac')
            first.fill('95')
            p.click('.lang-switch')
            with p.expect_download() as saved:
                p.locator('#guard-files a[download="integrate.txt"]').click()
            text=saved.value.path().read_text(encoding='utf8')
            self.assertIn('15, 120\n30, 90',text)
            self.assertIn('75 kWh',text)
            p.click('#guard-cancel')
            picker.select_option('integrate')
            expect(data.locator('.reference')).to_be_visible()
            expect(data.locator('[data-total]')).to_have_text('75 kWh')
            picker.select_option('runtime')
            p.click('.lang-switch')
            p.click('#guard-proceed')
            expect(p).to_have_url(self.base+dest+'/tool/energy/#runtime')
            expect(first).to_have_value('95')
            expect(box.locator('[data-total]')).to_have_text('5 h')
            basis.select_option('dc')
            expect(first).to_have_value('250')
            expect(box.locator('[data-total]')).to_have_text('10 h')
            p.click('.lang-switch')
            expect(p).to_have_url(self.base+root+'/tool/energy/#runtime')
            expect(first).to_have_value('250')
            basis.select_option('ac')
            expect(first).to_have_value('95')
            box.locator('[type=reset]').click()
            expect(first).to_have_value('10')
            basis.select_option('dc')
            expect(first).to_have_value('250')
            self.assertNotIn('15, 120',p.evaluate('JSON.stringify([location.href,localStorage,sessionStorage])'))

    def test_wrong_answer_and_recent_draft(self):
        p=self.page
        p.set_viewport_size({'width':320,'height':568})
        for root in ('/zh',''):
            dest='' if root else '/zh'
            p.goto(self.base+root+'/energy/practice/#market-01')
            card=p.locator('[data-check=market-01]')
            field=card.locator('input[type=text]')
            field.fill('310')
            card.locator('[type=submit]').click()
            p.click('.lang-switch')
            expect(p).to_have_url(self.base+dest+'/energy/practice/#market-01')
            expect(field).to_have_value('310')
            expect(card.locator('[data-reveal]')).to_be_visible()
            expect(card.locator('[data-result]')).to_contain_text('Check the units' if root else '再核对')
            field.fill('312')
            expect(card.locator('[data-reveal]')).to_be_hidden()
            card.locator('[type=submit]').click()
            p.select_option('[data-room] select','market-16')
            draft=p.locator('[data-check=market-16] input[type=text]')
            draft.fill('120')
            p.goto(self.base+dest+'/energy/')
            resume=p.locator('[data-resume=market]')
            expect(resume).to_contain_text('1/17')
            expect(resume).to_have_attribute('href',re.compile('#market-16$'))
            expect(p.locator('[data-gap=market]')).to_have_attribute('href',re.compile('#market-02$'))
            resume.click()
            expect(draft).to_have_value('120')
            draft.fill('')
            expect(resume).to_have_attribute('href',re.compile('#market-02$'))
            expect(p.locator('[data-gap=market]')).to_be_hidden()
            p.evaluate("localStorage.removeItem('energy:1:market-01')")
            p.goto('about:blank')
