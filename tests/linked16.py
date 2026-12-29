"""Check article exercise links and private, per-tab return navigation."""
import unittest

from playwright.sync_api import expect
import reading_interface


class LinkedPractice(unittest.TestCase):
    setUpClass = classmethod(reading_interface.ReadingInterface.setUpClass.__func__)
    setUp = reading_interface.ReadingInterface.setUp
    tearDown = reading_interface.ReadingInterface.tearDown

    def article(self, path):
        self.page.goto(self.base + path + '?q=omit-this')
        expect(self.page.locator('article.post')).to_be_visible()

    def back_to(self, path, target):
        p = self.page
        link = p.locator('[data-practice-return]')
        expect(link).to_have_attribute('href', path)
        link.click()
        expect(p).to_have_url(self.base + path)
        expect(target).to_be_focused()
        expect(target).to_be_in_viewport()
        self.assertIsNone(p.evaluate("sessionStorage.getItem('desk:practice-origin')"))

    def test_image_from_both_links(self):
        p = self.page
        p.set_viewport_size({'width': 320, 'height': 680})
        for prefix in ('/zh', ''):
            source = prefix + '/blog/pixels-and-photo-size/'
            self.article(source)
            links = p.locator('article.post a[href="' + prefix + '/tool/lab/#image"]')
            expect(links).to_have_count(2)
            for i in (0, 1):
                links.nth(i).click()
                expect(p.locator('#tab-image')).to_have_attribute('aria-selected', 'true')
                self.back_to(source, links.nth(i))

    def test_shared_exercise_keeps_both_readings(self):
        p = self.page
        slug = '/blog/ai-call-summary-audit/'
        self.article('/zh' + slug)
        p.locator('article a[href*="#field-check"]').first.click()
        expect(p.locator('#lab-task')).to_have_value('field-check')
        expect(p.locator('#lab-article')).to_have_attribute('href', '/zh/blog/ai-skill-to-arguments/')
        expect(p.locator('[data-practice-return]')).to_have_attribute('href', '/zh' + slug)
        p.go_back()
        expect(p.locator('article.post')).to_be_visible()
        p.go_forward()
        expect(p.locator('[data-practice-return]')).to_have_attribute('href', '/zh' + slug)
        p.locator('.lang-switch').click()
        expect(p.locator('#lab-article')).to_have_attribute('href', '/blog/ai-skill-to-arguments/')
        self.back_to(slug, p.locator('article a[href*="#field-check"]').first)

    def test_compute_and_return_in_translation(self):
        p = self.page
        slug = '/blog/energy-cloud-01-trace-a-reading/'
        self.article(slug)
        p.locator('article a[href="/tool/energy/#topics"]').first.click()
        tool = p.locator('[data-engine="topics"]')
        tool.locator('[type=submit]').click()
        expect(tool.locator('[data-total]')).not_to_be_empty()
        state = p.evaluate("history.state.practiceOrigin")
        self.assertEqual(state, {'source': slug, 'exercise': '/tool/energy/', 'index': 0})
        p.locator('.lang-switch').click()
        self.back_to('/zh' + slug, p.locator('article a[href="/zh/tool/energy/#topics"]').first)

    def test_isolation_and_new_tab(self):
        p = self.page
        self.article('/blog/field-notes-ai-wheel/')
        p.locator('article a[href*="/labs/ai-wheel/?case="]').first.click()
        expect(p.locator('[data-practice-return]')).to_have_count(1)
        p.goto(self.base + '/labs/ai-wheel/')
        expect(p.locator('[data-practice-return]')).to_have_count(0)
        p.evaluate("""() => sessionStorage.setItem('desk:practice-origin', JSON.stringify({
          source:'/blog/../admin/?q=invalid', exercise:'/tool/lab/', path:'/tool/lab/',
          index:0, time:Date.now()
        }))""")
        p.goto(self.base + '/tool/lab/?from=/blog/example/')
        expect(p.locator('[data-practice-return]')).to_have_count(0)
        self.article('/zh/blog/energy-storage-workshop-library-shift/')
        with p.expect_popup() as child:
            p.locator('.workshop-links a[href$="#runtime"]').click()
        child.value.wait_for_load_state()
        expect(child.value.locator('[data-practice-return]')).to_have_count(0)
        child.value.close()
        expect(p.locator('.workshop-links')).to_be_visible()


if __name__ == '__main__':
    unittest.main()
