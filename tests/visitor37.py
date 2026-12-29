"""Guest drafts, recent activity, games and slow connections on both sites."""
import unittest
from playwright.sync_api import expect
import reading_interface


class Visitor37(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def test_guest_copy_and_leave(self):
        p = self.page
        p.route('**/api/community/session*', lambda r:r.fulfill(json={'name':None}))
        p.route('**/api/community/posts/**', lambda r:r.fulfill(json={'items':[],'before':None}))
        p.add_init_script("""Object.defineProperty(navigator,'clipboard',{value:{
            writeText: async text=>{if(!window.canCopy)throw Error('no clipboard');window.copied=text}
        }})""")
        for prefix in ('/zh',''):
            p.goto(self.base+prefix+'/forum/?board=technology&discuss=ai-research-2612-03907#community')
            field = p.locator('[data-community-compose] [name=body]')
            field.fill('Guest example 37')
            p.once('dialog',lambda d:d.dismiss())
            p.locator('.lang-switch').click()
            expect(field).to_have_value('Guest example 37')
            copy = p.locator('[data-community-copy-draft]')
            copy.click()
            expect(p.locator('[data-community-copy-status]')).to_contain_text('失败' if prefix else 'failed')
            expect(field).to_have_value('Guest example 37')
            p.evaluate('window.canCopy=true')
            copy.click()
            expect(p.locator('[data-community-copy-status]')).to_have_text('已复制' if prefix else 'Copied')
            self.assertEqual('Guest example 37',p.evaluate('window.copied'))
            self.assertNotIn('Guest example 37',p.evaluate('JSON.stringify([localStorage,sessionStorage,location.href])'))
            p.locator('.lang-switch').click()
            expect(field).to_have_value('')
            field.fill('Updated example')
            p.once('dialog',lambda d:d.accept())
            p.locator('[data-community-home]').click()
            expect(p).not_to_have_url(self.base+('/zh' if not prefix else '')+'/forum/?board=technology&discuss=ai-research-2612-03907#community')

    def test_quiz_and_disclosures(self):
        p = self.page
        p.set_viewport_size({'width':320,'height':568})
        for prefix in ('/zh',''):
            p.goto(self.base+prefix+'/privacy/')
            expect(p.locator('main')).to_contain_text('分享链接' if prefix else 'copy for sharing')
            expect(p.locator('main')).to_contain_text('不随代码保存' if prefix else 'not saved with your code')
            p.goto(self.base+prefix+'/')
            choice=p.locator('[data-streak="3"]')
            choice.click()
            for _ in range(2):
                p.locator('.lang-switch').click()
                expect(choice).to_have_attribute('aria-pressed','true')
                expect(choice).to_be_in_viewport()
                expect(p.locator('.quick-quiz output')).not_to_be_empty()
            p.goto(self.base+prefix+'/')
            expect(choice).to_have_attribute('aria-pressed','false')

    def test_game_search_return_and_actual_play(self):
        p = self.page
        for prefix in ('/zh',''):
            p.goto(self.base+prefix+'/play/?q=2048')
            search=p.locator('#game-search')
            expect(search).to_have_value('2048')
            self.assertNotIn('q=',p.url)
            requests=[]
            def watch(req):
                if 'q=2048' in req.url or 'q=2048' in req.headers.get('referer',''):
                    requests.append(req.resource_type)
            p.on('request',watch)
            p.locator('[data-filter=puzzle]').click()
            p.locator('.lang-switch').click()
            expect(search).to_have_value('2048')
            tile=p.locator('.game-tile:visible a')
            expect(tile).to_have_count(1)
            tile.click()
            p.locator('main .back-link').click()
            expect(search).to_have_value('2048')
            expect(tile).to_be_focused()
            expect(tile).to_be_in_viewport()
            expect(p.locator('[data-filter=puzzle]')).to_have_attribute('aria-pressed','true')
            self.assertEqual(requests,[])
            p.remove_listener('request',watch)
            p.evaluate("localStorage.removeItem('sakura-arcade-recent')")
            search.fill('')
            p.locator('[data-game=light-garden] a').click()
            p.go_back()
            expect(p.locator('[data-game=light-garden] a')).to_be_focused()
            p.locator('[data-filter=recent]').click()
            expect(tile).to_have_count(0)
            p.locator('[data-filter=all]').click()
            p.locator('[data-game=light-garden] a').click()
            p.wait_for_load_state('load')
            p.locator('main button:visible').first.click()
            p.wait_for_function("localStorage.getItem('sakura-arcade-recent')?.includes('light-garden')")
            p.locator('main .back').click()
            expect(p.locator('[data-game=light-garden] a')).to_be_focused()
            p.locator('[data-filter=recent]').click()
            expect(tile).to_have_count(1)
            p.goto(self.base+prefix+'/play/2048/')
            for key in ('ArrowRight','ArrowDown','ArrowLeft'):
                p.keyboard.press(key)
            self.assertIn('2048',p.evaluate("localStorage.getItem('sakura-arcade-recent')"))

    def test_game_stars_and_retry(self):
        ctx=self.browser.new_context(viewport={'width':375,'height':812},reduced_motion='reduce')
        self.addCleanup(ctx.close)
        ctx.route('**/api/community/**',lambda r:r.abort())
        a,b=ctx.new_page(),ctx.new_page()
        a.goto(self.base+'/zh/play/')
        b.goto(self.base+'/play/')
        stars='.game-tile [data-favorite]'
        a.locator(stars).first.click()
        expect(b.locator(stars).first).to_have_attribute('aria-pressed','true')
        b.locator(stars).nth(1).click()
        expect(a.locator(stars).nth(1)).to_have_attribute('aria-pressed','true')
        a.reload()
        for p in (a,b):
            expect(p.locator(stars+'[aria-pressed=true]')).to_have_count(2)
            p.evaluate("""()=>{const write=Storage.prototype.setItem;window.unblock=()=>{Storage.prototype.setItem=write};
              Storage.prototype.setItem=function(k,v){if(k==='sakura-arcade-favorites')throw Error('quota');write.call(this,k,v)}}""")
            p.locator(stars).nth(2).click()
            expect(p.locator('#game-save-error')).to_be_visible()
            expect(p.locator(stars).nth(2)).to_have_attribute('aria-pressed','false')
            p.evaluate('unblock()')
            p.locator('#game-retry').click()
            expect(p.locator('#game-save-error')).to_be_hidden()
            p.reload()
            expect(p.locator(stars+'[aria-pressed=true]')).to_have_count(3)
            p.locator(stars).nth(2).click()
            expect(p.locator(stars+'[aria-pressed=true]')).to_have_count(2)

    def test_recent_tool_precedes_earlier_reading(self):
        p = self.page
        for prefix in ('/zh',''):
            p.goto(self.base+prefix+'/tool/csv/')
            p.goto(self.base+prefix+'/')
            hero=p.locator('[data-recent-work] a').first
            expect(hero).to_have_attribute('href',prefix+'/tool/csv/')
            def read(delta):
                p.evaluate("""delta=>document.dispatchEvent(new CustomEvent('desk-reading',{detail:{
                 title:'Reading example',href:'/blog/',when:Date.now()/1000+delta}}))""",delta)
            read(-40)
            expect(hero).to_have_attribute('href',prefix+'/tool/csv/')
            read(40)
            expect(hero).to_have_attribute('href','/blog/')
            p.goto(self.base+prefix+'/tool/?filter=recent')
            p.once('dialog',lambda dialog: dialog.accept())
            p.locator('#clear-recent').click()
            self.assertIsNone(p.evaluate("localStorage.getItem('sakura:recent-tools:v1:last')"))

    def test_saved_slow_catalogue(self):
        p = self.page
        p.route('**/api/community/session*', lambda r:r.fulfill(json={'name':None}))
        p.goto(self.base+'/zh/')
        p.locator('.feed-row:visible [data-quick-save]').first.click()
        expect(p.locator('.feed-row:visible [data-quick-save]').first).to_have_attribute('aria-pressed','true')
        for prefix in ('/zh',''):
            held=[]
            p.route('**/reader-index/*.json',lambda r:held.append(r),times=1)
            p.goto(self.base+prefix+'/account/#saved',wait_until='domcontentloaded')
            expect(p.locator('[data-reader-message]')).to_contain_text('加载文章' if prefix else 'Loading article')
            expect(p.locator('#saved h3')).to_contain_text('(1)')
            p.evaluate('scrollTo(0,0)')
            held[0].continue_()
            expect(p.locator('#saved li a')).to_have_count(1)
            expect(p.locator('main h1').first).to_be_in_viewport()
