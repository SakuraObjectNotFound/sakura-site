"""Browser regressions for the forum. Every community request stays in the fixture."""
import unittest
from urllib.parse import urlsplit, parse_qs

from playwright.sync_api import expect
import reading_interface


class ForumInteractions(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    tearDown = reading_interface.ReadingInterface.tearDown

    def setUp(self):
        reading_interface.ReadingInterface.setUp(self)
        self.writes = []
        self.moderator = 0
        self.page.route('**/api/community/**', self.community)
        self.page.add_init_script("localStorage.setItem('sakura-session-hint-v1','member')")
        self.page.on('dialog', lambda dialog: dialog.accept())

    def community(self, route):
        url = urlsplit(route.request.url)
        path = url.path.split('/community/')[-1]
        params = parse_qs(url.query)
        reply = dict(id=2, name='Alice', author_id=7, body='Original', revision=0, created=1710000000)
        if path == 'session':
            return route.fulfill(json=dict(name='Alice', username='alice', member=7, moderator=self.moderator))
        if path == 'moderation':
            return route.fulfill(json={'items': [{**reply, 'thread': 'forum:' + 'a' * 32, 'board': 'technology'}]})
        if path.startswith('posts/'):
            if 'single' in params:
                return route.fulfill(json={'focus': {**reply, 'revision': 1, 'body': 'Changed elsewhere'}})
            if 'batch' in params:
                items = [{**reply, 'id': n, 'name': 'Bob', 'author_id': 8, 'body': 'Long reply.\n' * 160}
                         for n in [3, 4]]
                return route.fulfill(json={'items': items, 'more': False})
            if 'after' in params:
                return route.fulfill(json={'new': 2})
            topic = dict(id=1, name='Bob', author_id=8, title='Question', board='technology',
                         body='How?', revision=0, created=1709999900, is_topic=1, answer=2)
            return route.fulfill(json={'topic': topic, 'items': [reply], 'latest': 2})
        if path.startswith('entry/'):
            self.writes.append((path, route.request.post_data_json))
            return route.fulfill(status=409, json={'error': 'stale'})
        route.fulfill(json={'emailRequired': False})

    def open_topic(self, prefix=''):
        self.page.goto(self.base + prefix + '/forum/?board=technology&topic=' + 'a' * 32 + '#community')
        expect(self.page.locator('[data-edit-entry="2"]')).to_be_visible()

    def test_unchanged_answer_needs_no_write(self):
        self.open_topic()
        card = self.page.locator('[data-post-id="2"]')
        card.locator('[data-edit-entry]').click()
        card.locator('textarea').fill('  Original  ')
        card.locator('button[type=submit]').click()
        self.assertEqual(self.writes, [])
        expect(card.locator('[data-edit-entry]')).to_be_focused()
        expect(self.page.locator('.accepted-answer')).to_have_count(1)

    def test_cancel_merge_keeps_delete_bound_to_displayed_revision(self):
        self.open_topic('/zh')
        card = self.page.locator('[data-post-id="2"]')
        card.locator('[data-edit-entry]').click()
        card.locator('textarea').fill('My revision')
        card.locator('button[type=submit]').click()
        card.locator('.edit-compare button').click()
        card.get_by_role('button', name='取消', exact=True).click()
        with self.page.expect_response('**/entry/delete'):
            card.get_by_role('button', name='删除', exact=True).click()
        self.assertEqual([(path, data['revision']) for path, data in self.writes],
                         [('entry/edit', 0), ('entry/delete', 0)])

    def test_moderation_cannot_open_second_copy_of_active_edit(self):
        self.moderator = 2
        self.open_topic()
        p = self.page
        p.locator('[data-edit-entry="2"]').click()
        body = p.locator('[data-post-id="2"] textarea')
        body.fill('Unsaved edit')
        p.locator('#moderation summary').click()
        duplicate = p.locator('#moderation [data-edit-entry="2"]')
        duplicate.wait_for(state='attached')
        self.assertEqual(p.locator('.community-entry-actions textarea').count(), 1)
        duplicate.click()
        expect(body).to_be_focused()
        expect(body).to_have_value('Unsaved edit')
        expect(p.locator('#moderation textarea')).to_have_count(0)

    def test_mute_stops_foreground_and_reconnect_checks(self):
        self.open_topic('/zh')
        p = self.page
        p.locator('[data-community-mute]').click()
        calls = p.evaluate("""() => {
          const fetch = window.fetch, calls = [];
          window.fetch = (url, options) => {
            if (url.includes('after=')) calls.push(url);
            return fetch(url, options);
          };
          window.dispatchEvent(new Event('focus'));
          window.dispatchEvent(new Event('online'));
          document.dispatchEvent(new Event('visibilitychange'));
          return calls;
        }""")
        self.assertEqual(calls, [])
        expect(p.locator('[data-community-updates]')).to_contain_text('已暂停检查')
        p.locator('[data-community-mute]').click()
        expect(p.locator('[data-community-writing-new]')).to_have_text('2 条新回复')

    def test_return_to_composer_during_slow_reply_load(self):
        self.open_topic()
        p = self.page
        p.evaluate("""() => {
          const fetch = window.fetch;
          window.fetch = (url, options) => url.includes('batch=1')
            ? new Promise(resolve => window.release = () => resolve(fetch(url, options)))
            : fetch(url, options);
          window.dispatchEvent(new Event('focus'));
        }""")
        p.locator('[data-community-new]').click()
        body = p.locator('[data-community-compose] textarea')
        body.fill('Continue typing')
        p.evaluate('release()')
        p.wait_for_function("!document.querySelector('[data-community-next-update]').disabled")
        expect(body).to_be_focused()
        expect(body).to_have_value('Continue typing')
        expect(p.locator('[data-community-new]')).to_be_visible()

    def test_skipping_to_end_of_long_reply_does_not_mark_it_read(self):
        self.open_topic()
        p = self.page
        p.evaluate("window.dispatchEvent(new Event('focus'))")
        p.locator('[data-community-new]').click()
        def scroll(selector, block):
            p.locator(selector).evaluate("(node, block) => node.scrollIntoView({block})", block)
            p.evaluate('new Promise(done => requestAnimationFrame(() => requestAnimationFrame(() => done())))')
        scroll('[data-end="4"]', 'end')
        scroll('[data-end="3"]', 'end')
        expect(p.locator('[data-community-new]')).to_have_text('1 new reply')
        scroll('[data-post-id="4"]', 'start')
        scroll('[data-end="4"]', 'end')
        expect(p.locator('[data-community-new]')).to_be_hidden()
