"""Forum journeys using real community handlers with two isolated browser sessions and a temporary DB."""
import os
import re
import tempfile
import unittest
from pathlib import Path
from urllib.parse import urlsplit, unquote

from playwright.sync_api import expect
from admin_and_lab import server
import reading_interface


class ForumJourney(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    tearDown = reading_interface.ReadingInterface.tearDown

    def setUp(self):
        reading_interface.ReadingInterface.setUp(self)
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.addCleanup(setattr, server, 'DB', server.DB)
        server.DB = Path(temp.name) / 'forum.db'
        server.initialize()
        with server.database(write=True) as db:
            db.executemany('INSERT INTO users(name,moderator) VALUES (?,0)', [('Mira',), ('Lin',)])
        self.requests = []
        self.receipt = None
        self.route(self.page, 1)

    def route(self, page, actor):
        service = object.__new__(server.Service)
        service.current_user = lambda db: db.execute(
            'SELECT *,9999999999 AS expires,1 AS created FROM users WHERE id=?', (actor,)).fetchone()

        def handle(route):
            req = route.request
            url = urlsplit(req.url)
            path = unquote(url.path.removeprefix('/api/community'))
            self.requests.append((req.url, req.headers.get('referer', ''), req.post_data or ''))
            try:
                if req.method == 'GET':
                    code, result, _ = service.read(path, url.query)
                else:
                    code, result, _ = service.write(path, req.post_data_json)
                    if self.receipt and path == '/topics':
                        code, result = self.receipt
                        self.receipt = None
                route.fulfill(status=code, json=result)
            except server.ApiError as error:
                route.fulfill(status=error.status, json={'error': error.code})
        page.route('**/api/community/**', handle)
        page.on('dialog', lambda dialog: dialog.accept())

    def photo(self, name, page=None):
        if out := os.environ.get('FORUM_EVIDENCE'):
            (page or self.page).screenshot(path=Path(out)/(name+'.png'))

    def write(self, page, body, title=None):
        if title:
            page.locator('[data-forum-post]').click()
            page.locator('[data-community-compose] [name=title]').fill(title)
        field = page.locator('[data-community-compose] textarea')
        field.fill(body)
        page.locator('[data-community-compose] [type=submit]').click()
        return field

    def test_two_readers_post_reply_accept_and_return(self):
        a = self.page
        b = self.browser.new_page(viewport={'width': 1280, 'height': 820}, reduced_motion='reduce')
        self.addCleanup(b.close)
        b.on('pageerror', lambda e: self.errors.append(str(e)))
        self.route(b, 2)
        a.goto(self.base+'/zh/forum/?board=technology')
        box = self.write(a, '预约日历按北京时间显示，下午五点半 UTC 应该算哪一天？', '跨时区预约怎么测？')
        expect(box).to_have_value('')
        a.locator('[data-community-posted] a').first.click()
        expect(a.locator('[data-community-topic]')).to_contain_text('跨时区预约')
        b.goto(self.base+'/forum/')
        expect(b.locator('[data-reader-preview]')).to_contain_text('跨时区预约')
        b.locator('[data-reader-preview] a').click()
        expect(self.write(b, 'Try 15:59 and 16:00 UTC. Check both sides of midnight.')).to_have_value('')
        a.evaluate("window.dispatchEvent(new Event('focus'))")
        a.locator('[data-community-new]').click()
        expect(a.locator('[data-community-status]')).to_have_text('')
        expect(a.locator('[data-community-incoming]')).to_contain_text('15:59')
        a.locator('[data-answer]').first.click()
        expect(a.locator('[data-community-topic]')).to_contain_text('已解决')
        a.locator('[data-reply-to]').first.click()
        expect(self.write(a, '用你说的 16:00 试过了，刚好跨日。')).to_have_value('')
        b.goto(self.base+'/forum/')
        b.locator('[data-forum-inbox] summary').click()
        expect(b.locator('[data-forum-inbox] ol a')).to_have_count(1)
        expect(b.locator('[data-forum-inbox] ol')).to_contain_text('replied to you')
        self.photo('local-inbox-en', b)
        b.locator('[data-forum-inbox] ol a').click()
        expect(b.locator('.focused-message')).to_contain_text('刚好跨日')
        b.locator('a[data-language-switch]:visible').first.click()
        expect(b.locator('.focused-message')).to_contain_text('刚好跨日')
        self.photo('local-reply-zh', b)
        a.goto(self.base+'/zh/forum/?view=solved')
        expect(a.locator('[data-reader-preview]')).to_contain_text('跨时区预约')
        a.locator('[data-forum-inbox] summary').click()
        expect(a.locator('[data-forum-inbox] ol')).to_contain_text('在你的主题下留言')
        self.photo('local-solved-zh')

    def test_retry_after_lost_receipt_and_after_deletion(self):
        page = self.page
        page.goto(self.base+'/zh/forum/?board=essays')
        self.receipt = 503, {'error': 'unavailable'}
        draft = self.write(page, '再读一遍，还有个问题。', '再读背影')
        expect(page.locator('[data-community-draft-status]')).to_contain_text('未收到')
        self.photo('local-retry')
        page.reload()
        expect(draft).to_have_value('再读一遍，还有个问题。')
        page.locator('[data-community-compose] [type=submit]').click()
        expect(draft).to_have_value('')
        expect(page.locator('[data-community-list] li')).to_have_count(1)
        self.receipt = 200, {'published': True}
        self.write(page, '保留待核对的内容。', '回执缺少编号')
        expect(page.locator('[data-community-feedback]')).to_contain_text('草稿仍在')
        with server.database(write=True) as db:
            db.execute("UPDATE posts SET approved=-2 WHERE id=2")
        page.locator('[data-community-compose] [type=submit]').click()
        expect(page.locator('[data-community-feedback]')).to_contain_text('已删除')
        expect(draft).to_have_value('保留待核对的内容。')

    def test_search_scope_private_handoff_and_ime(self):
        page = self.page
        page.set_viewport_size({'width':320,'height':568})
        page.goto(self.base+'/zh/forum/?board=technology&discuss=ai-lab-schedule-timezone#community')
        expect(self.write(page, '在示例中加入 ＭＩＸＥＤ   Case 作为对照。')).to_have_value('')
        page.goto(self.base+'/zh/forum/?board=essays')
        query = page.locator('[data-forum-search] input[type=search]')
        expect(query).to_be_visible()
        query.dispatch_event('compositionstart')
        query.fill('partialphonetic')
        page.wait_for_timeout(380)
        self.assertFalse(any('partialphonetic' in str(r) for r in self.requests))
        query.fill('mixed case')
        query.dispatch_event('compositionend')
        page.locator('[data-wide-search]').click()
        hit = page.locator('[data-pick-hit]:visible')
        expect(hit).to_contain_text('ＭＩＸＥＤ')
        page.locator('a[data-language-switch]:visible').first.click()
        expect(query).to_have_value('mixed case')
        expect(hit).to_be_visible()
        self.photo('local-search-en')
        page.locator('[data-forum-scope] input').uncheck()
        expect(hit).to_have_count(0)
        page.locator('[data-forum-scope] input').check()
        hit.click()
        expect(page.locator('.focused-message')).to_contain_text('ＭＩＸＥＤ')
        page.locator('[data-search-return]').click()
        expect(query).to_have_value('mixed case')
        expect(hit).to_be_visible()
        self.assertNotIn('q=',page.url)
        self.assertFalse(page.locator('a[href*="q="]:is(.forum-hit, .lang-switch, [data-forum-board])').count())
        self.assertTrue(any('mixed case' in body for _,_,body in self.requests))
        self.assertFalse(any('mixed' in (url+ref).lower() for url,ref,_ in self.requests))
        page.reload()
        expect(query).to_have_value('mixed case')

    def test_previous_member_inbox_response_is_not_shown(self):
        p = self.page
        p.route('**/api/community/topics?view=mine', lambda r: r.fulfill(json={
            'member':2, 'items':[{'name':'Wrong account','key':'blog:a','excerpt':'another account'}]}))
        p.goto(self.base+'/forum/')
        p.locator('[data-forum-inbox] summary').click()
        expect(p.locator('[data-inbox-status]')).to_contain_text('session changed')
        expect(p.locator('[data-forum-inbox] ol')).to_be_empty()

    def test_unavailable_search_during_rollout_keeps_the_composer(self):
        page = self.page
        page.route('**/api/community/topics/search', lambda r:r.fulfill(status=404, json={'error':'missing'}))
        page.goto(self.base+'/forum/')
        page.locator('[data-forum-post]').click()
        field = page.locator('[data-community-compose] textarea')
        field.fill('Pending draft')
        page.locator('[data-forum-search] input[type=search]').fill('searching')
        expect(page.locator('[data-community-retry]')).to_be_visible()
        expect(page.locator('[data-community-status]')).to_contain_text('temporarily unavailable')
        expect(field).to_be_visible()
        expect(field).to_have_value('Pending draft')
        page.locator('[data-forum-reset]').click()
        expect(page.locator('[data-community-compose] [type=submit]')).to_be_enabled()
        expect(field).to_have_value('Pending draft')

    def test_board_scope_after_old_link_and_detail(self):
        page = self.page
        page.goto(self.base+'/forum/?board=technology&scope=topics&q=UTC&view=waiting')
        expect(page.locator('[data-forum-search] [type=search]')).to_have_value('UTC')
        self.assertNotIn('q=',page.url)
        page.locator('[data-pick]:visible h3 a').first.click()
        page.locator('[data-forum-board="general"]').click()
        expect(page.locator('[data-forum-search] [type=search]')).to_have_value('UTC')
        expect(page.locator('[data-forum-search] select')).to_have_value('waiting')
        expect(page.locator('[data-forum-scope] input')).not_to_be_checked()
        page.locator('[data-forum-reset]').click()
        page.reload()
        expect(page.locator('[data-forum-search] [type=search]')).to_have_value('')

    def test_slow_detail_keeps_board_filters_in_both_languages(self):
        p = self.page
        held = []
        board = p.locator('[data-forum-board="general"]')
        search = p.locator('[data-forum-search] [type=search]')
        for prefix in ('/zh', ''):
            p.goto(self.base+prefix+'/forum/?board=technology&scope=topics&q=UTC&view=waiting')
            expect(search).to_have_value('UTC')
            p.route('**/_astro/client.*.js', lambda route: held.append(route))
            with p.expect_request('**/_astro/client.*.js'):
                p.locator('[data-pick]:visible h3 a').first.click(no_wait_after=True)
            guarded = board.evaluate('a => !!a.closest("[inert]")')
            held.pop().continue_()
            p.unroute('**/_astro/client.*.js')
            self.assertTrue(guarded, 'A slow detail page exposed a board without its search state')
            board.click()
            expect(search).to_have_value('UTC')
            self.assertNotIn('q=', p.url)
            expect(p.locator('[data-forum-search] select')).to_have_value('waiting')
            expect(p.locator('[data-forum-scope] input')).not_to_be_checked()

    def test_second_message_jump_wins(self):
        page = self.page
        pending = []
        parent = dict(id=1, revision=0, author_id=2, name='Lin', body='Older', created=1700000000)
        latest = dict(parent, id=50, parent=1, reply_to='Lin', body='Newest')

        def posts(route):
            if 'focus=' in route.request.url:
                pending.append(route)
            else:
                route.fulfill(json=dict(items=[latest], latest=50, before=50))
        page.route('**/api/community/posts/**', posts)
        page.goto(self.base+'/forum/?board=essays&discuss=20-fathers-back#community')
        with page.expect_request(re.compile('focus=1')):
            page.locator('.community-byline a[href*="post=1"]').click()
        page.locator('.post-anchor').click()
        pending[0].fulfill(json=dict(items=[parent], focus=parent, latest=50))
        expect(page.locator('.focused-message')).to_contain_text('Newest')
        expect(page.locator('a[data-language-switch]:visible').first).to_have_attribute('href',re.compile('post=50'))
        expect(page.locator('[data-community-latest]')).to_be_visible()
        self.assertIn('post=50',page.url)
        expect(page.locator('[data-community-more]')).to_be_enabled()

    def test_article_comments_wait_for_their_click_handler(self):
        p = self.page
        held = []
        p.route('**/_astro/CommunityPanel*.js', lambda route: held.append(route))
        button = p.locator('[data-community-open]')
        for prefix in ('/zh', ''):
            with p.expect_request('**/_astro/CommunityPanel*.js'):
                p.goto(self.base+prefix+'/reading/20-fathers-back/',wait_until='commit')
            expect(button).to_be_visible()
            blocked = button.is_disabled()
            held.pop(0).continue_()
            self.assertTrue(blocked, 'Click would be lost before the article script has loaded')
            button.click()
            expect(p.locator('[data-community-updates]')).to_be_visible()
            expect(p.locator('[data-community-compose] textarea')).to_be_editable()
