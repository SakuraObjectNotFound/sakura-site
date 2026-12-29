"""Round-trip checks for local-only information, home and short screens."""
import re
import unittest
from playwright.sync_api import expect
import reading_interface


class Visitor33(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def test_forum_one_decision(self):
        p = self.page
        p.route('**/api/community/session*', lambda r:r.fulfill(json={'name':None}))
        p.route('**/api/community/config*', lambda r:r.fulfill(json={'emailRequired':True}))
        p.route('**/api/community/posts/**', lambda r:r.fulfill(json={'items':[],'before':None}))
        p.add_init_script("""Object.defineProperty(navigator,'clipboard',{value:{
            writeText:async t=>{if(!window.allow)throw Error('copy blocked');window.result=t}
        }})""")
        for prefix in ('/zh',''):
            p.goto(self.base+prefix+'/forum/?board=technology&discuss=ai-research-2612-03907#community')
            body = p.locator('[data-community-compose] [name=body]')
            body.fill('Guest text')
            p.locator('[data-community-register-tab]').click()
            name = p.locator('[data-community-register] [name=username]')
            name.fill('DemoUser33')
            email = p.locator('[data-community-register] [name=email]')
            email.fill('demo@example.invalid')
            prepare = p.locator('main [data-prepare]').first
            draft = p.locator('[data-draft-mode=forum] textarea')
            draft_possible = prepare.is_visible()
            if draft_possible:
                prepare.click()
                draft.fill('Private example 33')
                p.keyboard.press('Escape')
            dialogs = []
            def stop(d):
                dialogs.append(d.message)
                d.dismiss()
            p.on('dialog',stop)
            p.locator('.lang-switch').click()
            self.assertEqual(len(dialogs),1)
            self.assertIn('注册' if prefix else 'registration',dialogs[0])
            self.assertIn('访客' if prefix else 'guest',dialogs[0])
            expect(name).to_have_value('DemoUser33')
            expect(email).to_have_value('demo@example.invalid')
            expect(body).to_have_value('Guest text')
            p.remove_listener('dialog', stop)
            p.once('dialog',lambda d:d.accept())
            p.locator('.lang-switch').click()
            expect(body).to_have_value('')
            expect(name).to_have_value('')
            expect(email).to_have_value('')
            p.goto(self.base+prefix+'/forum/')
            prepare.click()
            draft.fill('Private example 33')
            copy = p.locator('[data-draft-mode=forum] [data-copy]')
            copy.click()
            expect(draft).to_have_value('Private example 33')
            p.keyboard.press('Escape')
            p.once('dialog',stop)
            p.locator('.lang-switch').click()
            self.assertEqual(len(dialogs),2)
            prepare.click()
            expect(draft).to_have_value('Private example 33')
            p.evaluate('window.allow=true')
            copy.click()
            expect(p.locator('[data-draft-mode=forum] output')).to_contain_text('已复制' if prefix else 'Copied')
            p.keyboard.press('Escape')
            self.assertNotIn('Private example 33',p.evaluate('JSON.stringify([localStorage,sessionStorage,location.href])'))
            p.locator('.lang-switch').click()
            prepare.click()
            expect(draft).not_to_have_value('Private example 33')
            p.keyboard.press('Escape')
            p.locator('.lang-switch').click()
            expect(p).to_have_url(self.base+prefix+'/forum/')

    def test_month_steps(self):
        p = self.page
        for prefix in ('/zh',''):
            p.goto(self.base+prefix+'/tool/json/')
            month = '/tool/energy/month/'
            p.goto(self.base+prefix+month+'#quality')
            def step(expected):
                p.wait_for_function("""step=>JSON.parse(localStorage.getItem('sakura:recent-tools:v1')||'[]')[0]==='solar-'+step""",arg=expected)
                self.assertEqual(set(p.evaluate("JSON.parse(localStorage.getItem('sakura:recent-tools:v1:last'))")),{'id','when'})
            step('quality')
            for key in ('bill','dispatch','quality'):
                p.locator('.solar header nav a[href="#'+key+'"]').click()
                step(key)
            p.locator('#example').click()
            p.locator('#repair').click()
            expect(p.locator('#clean')).to_be_enabled(timeout=16000)
            p.select_option('#unit','C')
            p.click('#contract [type=submit]')
            step('dispatch')
            p.click('#meter-demo')
            step('bill')
            expect(p.locator('#export')).to_be_enabled()
            with p.expect_popup() as tab:
                p.evaluate("window.open('about:blank','_blank')")
            other = tab.value
            other.route('**/api/community/**',lambda r:r.abort())
            other.goto(self.base+('' if prefix else '/zh')+'/')
            expect(other.locator('[data-recent-work] a').first).to_have_attribute('href',('' if prefix else '/zh')+month+'#bill')
            other.close()

    def test_mobile_home(self):
        p = self.page
        for prefix in ('/zh',''):
            p.goto(self.base+prefix+'/')
            for w,h in [(320,568),(360,640),(390,844)]:
                p.set_viewport_size({'width':w,'height':h})
                p.evaluate('document.fonts.ready')
                p.wait_for_timeout(130)
                for sel in ('.hero-actions a','.start-routes a'):
                    self.assertTrue(p.locator(sel).evaluate_all("""links=>links.length && links.every(a=>{
                      const {top,bottom}=a.getBoundingClientRect();
                      const edge=document.querySelector('.phone-bar')?.getBoundingClientRect().top||innerHeight;
                      return top>=edge || bottom<=edge+1
                    })"""),(prefix,w,sel))

    def test_play_rotate_and_transfer(self):
        p = self.page
        for prefix in ('/zh',''):
            path='/play/light-garden/'
            p.goto(self.base+prefix+path)
            p.locator('#game-start').click()
            cells = p.locator('.game-grid-board button')
            for i in (0,1,0,1):
                cells.nth(i).click()
            status = p.locator('#game-status')
            expect(status).to_contain_text('4 步' if prefix else 'Moves: 4')
            state = cells.all_text_contents()
            p.set_viewport_size({'width':740,'height':320})
            expect(p.locator('#game-focus')).to_have_attribute('aria-pressed','true')
            p.wait_for_function("""()=>document.querySelector('.game-grid-board').getBoundingClientRect().bottom<=innerHeight""")
            r=p.locator('.game-grid-board').bounding_box()
            self.assertGreaterEqual(r['y'],0)
            self.assertLessEqual(r['y']+r['height'],320)
            p.locator('#game-zoom').click()
            self.assertGreater(p.locator('.game-grid-board').bounding_box()['height'],320)
            p.locator('#game-zoom').click()
            p.keyboard.press('Escape')
            expect(p.locator('#game-focus')).to_have_attribute('aria-pressed','false')
            p.set_viewport_size({'width':390,'height':844})
            switch = p.locator('.lang-switch')
            p.once('dialog',lambda d:d.dismiss())
            switch.click()
            expect(p).to_have_url(self.base+prefix+path)
            self.assertEqual(state,cells.all_text_contents())
            p.once('dialog',lambda d:d.accept())
            switch.click()
            expect(p).to_have_url(self.base+('' if prefix else '/zh')+path)
            expect(status).to_contain_text('Moves: 4' if prefix else '4 步')
            self.assertEqual(state,cells.all_text_contents())
            self.assertIsNone(p.evaluate("sessionStorage.getItem('arcade:round-once')"))
            p.goto(self.base+prefix+'/play/minesweeper/')
            p.locator('[data-size="16"]').click()
            p.locator('#flag-mode').click()
            p.locator('.mine-cell').nth(5).click()
            p.once('dialog',lambda d:d.accept())
            switch.click()
            expect(p.locator('.mine-cell')).to_have_count(256)
            expect(p.locator('.mine-cell').nth(5)).to_have_class(re.compile('flagged'))
            p.goto(self.base+prefix+'/play/2048/')
            expect(p.locator('#board-2048 .tile')).to_have_count(16)
            for key in ('ArrowDown','ArrowUp','ArrowRight'):
                p.keyboard.press(key)
            board=p.locator('#board-2048 .tile')
            values=board.all_text_contents()
            p.once('dialog',lambda d:d.accept())
            switch.click()
            expect(p).to_have_url(self.base+('' if prefix else '/zh')+'/play/2048/')
            expect(board).to_have_count(16)
            self.assertEqual(values,board.all_text_contents())
