"""Exercise browser-local file processing under the deployed tool policy."""
import json
import os
import subprocess
import unittest
from functools import partial
from http.server import ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright
from site_navigation import NavigationFiles


def pdf_info(path):
    script = "const pdf=await import('pdf-lib');const doc=await pdf.PDFDocument.load((await import('node:fs')).readFileSync(process.argv[1]));console.log(JSON.stringify(doc.getPages().map(page=>page.getRotation().angle)));"
    return json.loads(subprocess.check_output(['node','--input-type=module','-e',script,path],cwd=Path(__file__).resolve().parents[1]))

class ToolWorkbenches(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        dist = Path(__file__).resolve().parents[1] / "dist"
        server = ThreadingHTTPServer(("127.0.0.1", 0), partial(NavigationFiles, directory=dist))
        Thread(target=server.serve_forever, daemon=True).start()
        cls.addClassCleanup(server.server_close)
        cls.addClassCleanup(server.shutdown)
        cls.base = f"http://127.0.0.1:{server.server_port}"
        playwright = sync_playwright().start()
        cls.addClassCleanup(playwright.stop)
        cls.browser = playwright.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH"))
        cls.addClassCleanup(cls.browser.close)

    def test_zh_mobile(self):
        self.check_tools('zh/', 360)

    def test_en_desktop(self):
        self.check_tools('', 1280)

    def test_local_month_worker(self):
        files = Path(__file__).resolve().parents[1] / 'src/data/solar'
        for prefix, width in (('/zh', 375), ('', 1280)):
            p = self.browser.new_page(viewport={'width': width, 'height': 810})
            seen, errors = [], []
            p.on('request', lambda r: seen.append((r.url, r.method)))
            p.on('pageerror', lambda e: errors.append(str(e)))
            p.goto(self.base + prefix + '/tool/energy/month/')
            self.assertFalse(any('aug-' in u for u, _ in seen))
            # An in-flight sample or parse must not resurrect a cancelled table.
            p.click('#example')
            expect(p.locator('#repair')).to_be_enabled()
            p.evaluate("""() => {
              document.querySelector('#repair').click();
              const stop = document.querySelector('#cancel-month');
              new MutationObserver((_, observer) => {
                if (!stop.hidden) { observer.disconnect(); stop.click(); }
              }).observe(stop, {attributes:true});
            }""")
            expect(p.locator('[data-status=flow]')).to_contain_text('已清空' if prefix else 'Month cleared')
            expect(p.locator('#clean')).to_be_disabled()
            expect(p.locator('#export')).to_be_disabled()
            p.reload()
            seen.clear()
            p.set_input_files('#source', files / 'aug-raw.csv')
            expect(p.locator('#proof')).to_be_enabled()
            p.set_input_files('#proof', files / 'aug-evidence.csv')
            expect(p.locator('#clean')).to_be_enabled()
            p.select_option('#unit', 'C')
            p.click('#contract [type=submit]')
            expect(p.locator('#metrics')).to_contain_text('3922.29')
            expect(p.locator('#meter-demo')).to_be_disabled()
            p.set_input_files('#meter', files / 'aug-meter.csv')
            expect(p.locator('[data-status=meter]')).to_contain_text('2525.82')
            expect(p.locator('#days button')).to_have_count(31)
            self.assertFalse(any('aug-' in u for u, _ in seen))
            for button, n in [('export',2977), ('clean',2977), ('summary-file',19)]:
                with p.expect_download() as item:
                    p.click('#' + button)
                result = item.value.path().read_text('utf-8-sig').splitlines()
                self.assertEqual(len(result), n)
                if button == 'export':
                    self.assertIn('meter_import_kwh', result[0])
                    self.assertTrue(result[0].endswith(',unit,power_kw,capacity_kwh'))
                    self.assertTrue(all(row.endswith(',C,100,240') for row in result[1:]))
                if button == 'summary-file':
                    self.assertEqual(result[1:4], ['unit,,C,C', 'power_kw,,100,100', 'capacity_kwh,,240,240'])
            p.select_option('#unit', 'B')
            expect(p.locator('#export')).to_be_disabled()
            p.click('#contract [type=submit]')
            expect(p.locator('#meter')).to_be_enabled()
            p.set_input_files('#meter', files / 'aug-meter.csv')
            expect(p.locator('#differences summary')).to_be_visible()
            self.assertNotIn('2525.82', p.inner_text('[data-status=meter]'))
            self.assertTrue(all(method=='GET' and u.startswith(self.base+'/') for u,method in seen))
            self.assertEqual(errors, [])
            p.context.close()

    def check_tools(self, lang, width):
        base = self.base
        errors=[]
        page=self.browser.new_page(viewport={'width':width,'height':830},accept_downloads=True)
        self.addCleanup(page.close)
        page.set_default_timeout(6500)
        page.on('pageerror',lambda error: errors.append(str(error)))
        external=[]
        page.on('request',lambda request: external.append(request.url) if request.method=='POST' or not request.url.startswith((base,'data:','blob:')) else None)
        el=page.locator
        def open_tool(name=''):
            page.goto(base+'/'+lang+'tool/'+name,wait_until='load')
            page.wait_for_timeout(90)
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),(name,'overflow')
        def check():
            assert not errors,errors
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth'),page.url
            assert not external,external
        def download(selector):
            with page.expect_download() as item: el(selector).click()
            return item.value.path()
        def invalid():
            expect(el('#wb-status.wb-error')).to_be_visible()
            assert el('#wb-downloads a').count()==0
        open_tool()
        cards = el('[data-tool-card]:not([data-kit])')
        assert cards.count() == 32  # 13 file/text utilities and 19 energy calculators.
        assert cards.evaluate_all("els=>new Set(els.map(e=>e.dataset.id)).size") == 32
        el('[data-filter="files"]').click()
        assert el('[data-tool-card]:not([data-kit]):visible').count()==3
        el('#tool-search-input').fill('PDF')
        el('[data-favorite-button="pdf"]').click()
        el('[data-id="pdf"] a').click()
        expect(el('#wb-star')).to_have_attribute('aria-pressed','true')
        el('#wb-star').click()
        expect(el('#wb-star')).to_have_attribute('aria-pressed','false')
        el('#wb-run').click()
        invalid()
        el('#wb-sample').click()
        expect(el('#wb-files li')).to_have_count(1)
        el('#wb-files input').fill('2,1-2')
        el('#wb-run').click()
        invalid()
        el('#wb-files input').fill('3,1-2')
        el('#wb-files select').select_option('90')
        el('#wb-mode').select_option('split')
        el('#wb-run').click()
        expect(el('#wb-downloads a')).to_have_count(2)
        assert pdf_info(download('#wb-downloads a:nth-child(1)'))==[90]
        assert pdf_info(download('#wb-downloads a:nth-child(2)'))==[90,90]
        el('#wb-sample').click()
        expect(el('#wb-files li')).to_have_count(2)
        el('#wb-files li:last-child button').first.click()
        el('#wb-mode').select_option('merge')
        el('#wb-run').click()
        expect(el('#wb-downloads a')).to_have_count(1)
        assert pdf_info(download('#wb-downloads a'))==[0,0,0,90,90,90]
        el('#wb-clear').click()
        el('#wb-pdf').set_input_files({'name':'broken.pdf','mimeType':'application/pdf','buffer':b'broken'})
        invalid()
        check()
        open_tool('diff/')
        el('#wb-sample').click()
        expect(el('.wb-new')).to_have_count(2)
        el('#wb-mode').select_option('json')
        el('#wb-run').click()
        expect(el('.wb-new')).to_have_count(1)
        el('#wb-changes').check()
        assert el('.wb-same:visible').count()==0
        el('#wb-input-1').fill('{"count":4,"state":"draft"}')
        el('#wb-run').click()
        assert not el('#wb-diff').is_visible()
        assert not el('#wb-status.wb-error').count()
        el('#wb-input-1').fill('{')
        el('#wb-run').click()
        invalid()
        el('#wb-mode').select_option('text')
        el('#wb-input-0').fill('<img onerror=alert()>')
        el('#wb-input-1').fill('hello')
        el('#wb-run').click()
        expect(el('#wb-lines img')).to_have_count(0)
        assert 'hello' in download('#wb-downloads a').read_text(encoding='utf8')
        check()
        open_tool('csv/')
        el('#wb-input-0').fill('id,value,test\n001,"你好,\n""world""",0')
        el('#wb-run').click()
        expect(el('#wb-downloads a')).to_have_count(1)
        assert json.loads(el('#wb-output').input_value())==[{'id':'001','value':'你好,\n"world"','test':'0'}]
        el('#wb-input-0').fill('x,x\n1,2')
        el('#wb-run').click()
        invalid()
        el('#wb-mode').select_option('json')
        el('#wb-input-0').fill('[{"x":"=2+2","__proto__":"ok"},{"x":"001","z":2}]')
        el('#wb-run').click()
        data=download('#wb-downloads a').read_text(encoding='utf-8-sig')
        assert "'=2+2" in data and '__proto__' in data and '001' in data
        el('#wb-input-0').fill('[{"id":999999999999999999}]')
        el('#wb-run').click()
        invalid()
        el('#wb-separator').select_option('tab')
        el('#wb-sample').click()
        el('#wb-confirm').click()
        expect(el('#wb-downloads a')).to_have_attribute('download','converted.tsv')
        check()
        open_tool('qr/')
        el('#wb-input-0').fill('https://example.org/a?b=安全')
        el('#wb-run').click()
        expect(el('#wb-canvas')).to_be_visible()
        assert download('#wb-downloads a:nth-child(1)').read_bytes().startswith(b'\x89PNG')
        vector=download('#wb-downloads a:nth-child(2)').read_text(encoding='utf8')
        assert vector.startswith('<svg') and 'fill="white"' in vector and 'example.org' not in vector
        el('#wb-input-0').fill('字'*401)
        el('#wb-run').click()
        invalid()
        check()
        assert page.evaluate('!Object.values(localStorage).some(x=>x.includes("example.org"))')
