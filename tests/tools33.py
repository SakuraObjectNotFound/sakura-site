"""Bilingual workbook, file and result protection, temporary browser data only."""
import json
import re
import unittest

from playwright.sync_api import expect
import reading_interface


class ToolProtection(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def pages(self):
        c = self.browser.new_context(viewport={'width':390,'height':844}, has_touch=True, reduced_motion='reduce')
        self.addCleanup(c.close)
        c.set_default_timeout(8000)
        c.route('**/api/community/**',lambda r:r.abort())
        return c.new_page(),c.new_page()

    def test_station_waits_for_draft(self):
        p=self.page
        for prefix in ('/zh',''):
            path=self.base+prefix+'/energy/station/?site=cold#step-1'
            field=p.locator('[data-site=cold] [name=delivered]')
            p.goto(path)
            field.fill('40.5')
            p.wait_for_function("JSON.parse(localStorage.getItem('station:1:cold'))?.entries.delivered==='40.5'")
            p.goto('about:blank')
            waiting=[]
            pattern=re.compile(r'/(?:_astro|src/components)/EnergyStation[^/]*')
            p.route(pattern,lambda route:waiting.append(route),times=1)
            with p.expect_request(pattern):
                p.goto(path,wait_until='commit')
            expect(field).to_be_disabled()
            expect(p.locator('[data-meter]')).to_contain_text('正在恢复' if prefix else 'Restoring')
            waiting[0].continue_()
            expect(field).to_be_enabled()
            expect(field).to_have_value('40.5')
            field.fill('55')
            p.wait_for_function("JSON.parse(localStorage.getItem('station:1:cold'))?.entries.delivered==='55'")

    def test_station_export_and_home(self):
        a,b=self.pages()
        for lang,alt in [('/zh',''),('','/zh')]:
            path='/energy/station/?site=cold#step-1'
            a.goto(self.base+lang+path)
            page=a.locator('[data-site=cold] [data-step="0"]')
            for i,v in enumerate(['40.5','45','50']):
                page.locator('input').nth(i).fill(v)
            page.locator('select').select_option('C')
            page.locator('[type=submit]').click()
            expect(a.locator('[data-meter]')).to_contain_text('1 / 6')
            b.goto(self.base+alt+'/')
            entry=b.locator('[data-site-launch]')
            expect(entry).to_contain_text('1 / 6')
            a.select_option('[data-switch]','mill')
            expect(entry).to_have_attribute('href',re.compile(r'site=cold#step-1$'))
            entry.click()
            expect(b.locator('[data-switch]')).to_have_value('cold')
            a.select_option('[data-switch]','cold')
            a.bring_to_front()
            field=page.locator('input').first
            field.tap()
            b.bring_to_front()
            b.locator('[data-site=cold] [name=delivered]').fill('55')
            expect(a.locator('[data-meter]')).to_contain_text('0 / 6')
            a.bring_to_front()
            with a.expect_download() as download:
                a.locator('[data-export]').tap()
            self.assertEqual(json.loads(download.value.path().read_text(encoding='utf8'))['entries']['delivered'],'55')
            expect(field).to_have_value('55')
            a.select_option('[data-switch]','mill')
            a.locator('[data-site=mill] [data-step="0"] input').first.fill('16')
            b.goto(self.base+alt+'/')
            expect(entry).to_have_attribute('href',re.compile('site=mill#step-1$'))
            a.evaluate('localStorage.clear()')
            a.goto('about:blank')
            b.goto('about:blank')

    def test_project_copy_and_fallback(self):
        for lang,alt in [('/zh',''),('','/zh')]:
            a,b=self.pages()
            a.add_init_script("Object.defineProperty(navigator,'clipboard',{value:{writeText:async text=>window.copied=text}})")
            path='/energy/projects/#storage'
            a.goto(self.base+lang+path)
            b.goto(self.base+alt+path)
            form=a.locator('[data-project=storage]')
            other=b.locator('[data-project=storage]')
            field=form.locator('[data-entry]').first
            field.fill('45')
            copy=form.locator('[data-copy-sheet]')
            copy.click()
            self.assertIn('45',a.evaluate('window.copied'))
            status=form.locator('[data-copy-status]')
            expect(status).to_contain_text('已复制' if lang else 'Worksheet copied')
            other.locator('[data-entry]').first.fill('89')
            expect(field).to_have_value('89')
            expect(status).to_contain_text('另一页' if lang else 'changed')
            self.assertIn('45',a.evaluate('window.copied'))
            copy.click()
            self.assertIn('89',a.evaluate('window.copied'))
            b.once('dialog',lambda d:d.accept())
            other.locator('[data-clear]').click()
            expect(field).to_have_value('')
            expect(status).to_contain_text('另一页' if lang else 'changed')
            a.evaluate("""()=>{
                Storage.prototype.setItem=()=>{throw new DOMException('Full','QuotaExceededError')};
                navigator.clipboard.writeText=async()=>{throw new DOMException('No','NotAllowedError')};
            }""")
            field.fill('19.25')
            copy.click()
            expect(status).to_contain_text('下载' if lang else 'Download')
            for selector in ('[data-project=storage] [data-download-sheet]','#guard-files a'):
                if 'guard' in selector:
                    a.click('.lang-switch')
                with a.expect_download() as download:
                    a.locator(selector).click()
                self.assertIn('19.25',download.value.path().read_text(encoding='utf8'))
            a.click('#guard-cancel')
            expect(field).to_have_value('19.25')
            a.click('.lang-switch')
            a.click('#guard-proceed')
            expect(a).to_have_url(self.base+alt+path)
            expect(field).to_have_value('')

    def test_recent_filtered_clear(self):
        for lang,alt in [('/zh',''),('','/zh')]:
            a,b=self.pages()
            path='/tool/?filter=recent'
            a.set_viewport_size({'width':320,'height':568})
            a.goto(self.base+lang+path)
            a.evaluate("""()=>{
                localStorage.setItem('sakura:recent-tools:v1',JSON.stringify(['csv','json','pdf']));
                localStorage.setItem('sakura:recent-tools:v1:last',JSON.stringify({id:'csv',when:123}));
            }""")
            a.reload()
            b.goto(self.base+alt+path)
            a.fill('#tool-search-input','PDF')
            expect(a.locator('#clear-matched')).to_contain_text('1')
            expect(a.locator('#clear-recent')).to_contain_text('3')
            a.once('dialog',lambda d:d.dismiss())
            a.click('#clear-recent')
            expect(b.locator('[data-tool-card]:visible')).to_have_count(3)
            a.click('#clear-matched')
            expect(b.locator('[data-tool-card]:visible')).to_have_count(2)
            self.assertEqual(a.evaluate("JSON.parse(localStorage.getItem('sakura:recent-tools:v1:last')).id"),'csv')
            self.assertTrue(a.evaluate('document.documentElement.scrollWidth<=innerWidth'))
            a.once('dialog',lambda d:d.accept())
            a.click('#clear-recent')
            expect(b.locator('[data-tool-card]:visible')).to_have_count(0)
            self.assertIsNone(a.evaluate("localStorage.getItem('sakura:recent-tools:v1:last')"))

    def test_text_preservation(self):
        p=self.page
        raw='line 10\nline 2\nline 10\n  line 2 \n\n'
        p.set_viewport_size({'width':320,'height':568})
        for root in ('/zh',''):
            p.goto(self.base+root+'/tool/lab/#text')
            field=p.locator('#text-input')
            field.fill(raw)
            for name in ['trim','sort','unique','upper','lower']:
                if name=='lower':
                    field.fill(raw.upper())
                initial=field.input_value()
                p.click('[data-text-action='+name+']')
                self.assertNotEqual(field.input_value(),initial)
                if name=='unique':
                    current=field.input_value()
                    for selector,want in [('#original-text',raw),('#current-text',current)]:
                        with p.expect_download() as item:
                            p.click(selector)
                        self.assertEqual(item.value.path().read_bytes(),want.encode())
                    p.click('.lang-switch')
                    with p.expect_download() as item:
                        p.locator('#guard-files a').first.click()
                    self.assertEqual(item.value.path().read_bytes(),raw.encode())
                    p.click('#guard-cancel')
                    field.press('Control+z')
                else:
                    p.click('#undo-text')
                expect(field).to_have_value(initial)

    def test_edit_invalidates_output(self):
        p=self.page
        p.add_init_script("Object.defineProperty(navigator,'clipboard',{value:{writeText:async t=>window.copied=t}})")
        for root in ('/zh',''):
            p.goto(self.base+root+'/tool/cron/')
            p.fill('#cron-input','0 9 * * *')
            p.click('#parse-cron')
            expect(p.locator('#cron-result time')).to_have_count(5)
            p.fill('#cron-input','0 20 * * *')
            expect(p.locator('#cron-result time')).to_have_count(0)
            p.click('#parse-cron')
            expect(p.locator('#cron-result time').first).to_contain_text('20:00')
            p.goto(self.base+root+'/tool/lab/#encoding')
            p.fill('#encoding-input','A-one')
            p.click('#run-encoding')
            p.fill('#encoding-input','B-two')
            expect(p.locator('#encoding-output')).to_have_value('')
            expect(p.locator('#copy-encoding')).to_be_disabled()
            p.click('#run-encoding')
            p.click('#copy-encoding')
            self.assertEqual(p.evaluate('window.copied'),'Qi10d28=')
            p.select_option('#encoding-mode','url-encode')
            expect(p.locator('#copy-encoding')).to_be_disabled()
            p.click('#tab-timestamp')
            p.fill('#timestamp-input','1700000000')
            p.click('#convert-timestamp')
            p.fill('#timestamp-input','1710000000')
            expect(p.locator('#timestamp-results')).to_be_hidden()
            expect(p.locator('#copy-timestamp')).to_be_disabled()
            p.click('#convert-timestamp')
            p.click('#copy-timestamp')
            self.assertEqual(p.evaluate('window.copied'),p.evaluate('new Date(1710000000000).toISOString()'))
            p.click('#tab-regex')
            p.fill('#regex-pattern','a')
            p.fill('#regex-flags','g')
            p.fill('#regex-input','banana')
            p.click('#run-regex')
            expect(p.locator('#regex-summary')).to_contain_text('3')
            p.fill('#regex-input','rice')
            expect(p.locator('#regex-result')).to_be_hidden()
            p.click('#run-regex')
            expect(p.locator('#regex-result')).to_be_visible()
            expect(p.locator('#regex-matches li')).to_have_count(0)

    def test_image_export_versions(self):
        p=self.page
        for root in ('/zh',''):
            p.goto(self.base+root+'/tool/lab/#image')
            fixture={'name':'sample.png','mimeType':'image/png','buffer':p.screenshot()}
            p.set_input_files('#image-file',fixture)
            p.fill('#image-width','240')
            p.select_option('#image-format','image/png')
            p.click('#process-image')
            download=p.locator('#download-image')
            expect(download).to_be_visible()
            p.fill('#image-width','120')
            p.select_option('#image-format','image/jpeg')
            expect(download).to_be_hidden()
            expect(p.locator('#image-result-info')).to_have_text('')
            p.click('.lang-switch')
            expect(p.locator('#guard-files a[download$=".png"]')).to_have_count(0)
            p.click('#guard-cancel')
            p.click('#process-image')
            expect(download).to_be_visible()
            expect(p.locator('#image-result-info')).to_contain_text('120 ×')
            with p.expect_download() as direct:
                download.click()
            p.click('.lang-switch')
            with p.expect_download() as backup:
                p.click('#guard-files a[download$=".jpg"]')
            self.assertTrue(direct.value.path().read_bytes().startswith(b'\xff\xd8'))
            self.assertEqual(direct.value.path().read_bytes(),backup.value.path().read_bytes())
            p.click('#guard-cancel')
            self.assertEqual(p.locator('#image-result-preview').evaluate('e=>e.naturalWidth'),120)
            p.locator('#image-quality').press('ArrowLeft')
            expect(download).to_be_hidden()

    def test_image_chosen_during_module_load(self):
        p=self.page
        for prefix in ('/zh',''):
            waiting=[]
            pattern=re.compile(r'/(?:_astro/media\.[^/]+\.js|src/toolkit/media\.mjs)')
            p.route(pattern,lambda route:waiting.append(route),times=1)
            with p.expect_request(pattern):
                p.goto(self.base+prefix+'/tool/image-rotate/',wait_until='commit')
            field=p.locator('#kit-form input[type=file]')
            field.set_input_files({'name':'early.png','mimeType':'image/png','buffer':p.screenshot()})
            waiting[0].continue_()
            expect(p.locator('[data-files]')).to_contain_text('early.png')
            p.locator('#kit-run').click()
            link=p.locator('#kit-downloads a')
            expect(link).to_have_count(1)
            before=link.get_attribute('href')
            field.set_input_files({'name':'bad.png','mimeType':'image/png','buffer':b'not an image'})
            expect(p.locator('.kit-message.error')).to_be_visible()
            self.assertEqual(field.evaluate('f=>f.files[0]?.name'),'early.png')
            expect(link).to_have_attribute('href',before)

    def test_bad_images_retain_original(self):
        p=self.page
        for root in ('/zh',''):
            for name,count in [('image-rotate',1),('image-palette',1),('image-ico',2)]:
                p.goto(self.base+root+'/tool/'+name+'/')
                field=p.locator('#kit-form input[type=file]')
                field.set_input_files({'name':'first.png','mimeType':'image/png','buffer':p.screenshot()})
                p.click('#kit-run')
                links=p.locator('#kit-downloads a')
                expect(links).to_have_count(count)
                before=links.evaluate_all('ls=>ls.map(x=>x.href)')
                field.set_input_files({'name':'bad.png','mimeType':'image/png','buffer':b'not an image'})
                expect(p.locator('.kit-message.error')).to_be_visible()
                self.assertEqual(field.evaluate('f=>f.files[0].name'),'first.png')
                self.assertEqual(links.evaluate_all('ls=>ls.map(x=>x.href)'),before)
                with p.expect_download() as recovered:
                    links.first.click()
                self.assertGreater(recovered.value.path().stat().st_size,0)
                p.click('.lang-switch')
                expect(p.locator('#guard-files a[href^="blob:"]')).to_have_count(count+1)
                p.click('#guard-cancel')
                expect(links).to_have_count(count)

    def test_pdf_failed_append(self):
        p=self.page
        for root in ('/zh',''):
            p.goto(self.base+root+'/tool/pdf/')
            p.click('#wb-sample')
            p.fill('#wb-files input','3,1-2')
            p.select_option('#wb-files select','90')
            p.select_option('#wb-mode','split')
            p.click('#wb-run')
            files=p.locator('#wb-downloads a')
            expect(files).to_have_count(2)
            before=files.evaluate_all('ls=>ls.map(x=>x.href)')
            p.set_input_files('#wb-pdf',{'name':'bad.pdf','mimeType':'application/pdf','buffer':b'bad'})
            expect(p.locator('#wb-status.wb-error')).to_be_visible()
            self.assertEqual(files.evaluate_all('ls=>ls.map(x=>x.href)'),before)
            p.click('.lang-switch')
            for link in p.locator('#guard-files a').all():
                with p.expect_download() as item:
                    link.click()
                self.assertTrue(item.value.path().read_bytes().startswith(b'%PDF'))
            expect(p.locator('#guard-files a')).to_have_count(2)
            p.click('#guard-cancel')
            expect(p.locator('#wb-files input')).to_have_value('3,1-2')
            expect(p.locator('#wb-files select')).to_have_value('90')
            p.click('.lang-switch')
            p.click('#guard-proceed')
            expect(p).to_have_url(self.base+('' if root else '/zh')+'/tool/pdf/')
            expect(p.locator('#wb-files li')).to_have_count(0)
