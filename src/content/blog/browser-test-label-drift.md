---
title: "An extra dropdown broke the browser test. Did the assistant fix the right control?"
description: "Recreate a two-filter regression in Playwright. Verify both the change of topic and the month that should stay untouched."
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
ai: {"kind":"guide","topic":"evaluation"}
tags: ["AI Guide","Playwright","Testing","Python"]
featured: false
draft: false
summaryZh: "用 Playwright 重现后台筛选器变成两个的故障，分别检查主题是否更新、月份是否保持原值。"
---

This site’s story inbox used to have a single topic dropdown. Adding a month selector for the archive stopped the browser test. Its locator matched two elements. That error exposed an assumption the original test had quietly made.

[Momentic’s account](https://openai.com/business/customer-stories/momentic) describes maintaining browser tests as products change. [CodeRabbit’s design case study](https://openai.com/business/customer-stories/coderabbit-design-production-codex) follows a designer taking changes into production. This exercise reduces our own failure to a local page that anyone can run with no site account.

## Give the assistant a testable request

> Select Java as the topic. Keep the month at June. The result area must display Java. The two controls may change places later. Report the old locator’s match count, then provide a fix and two assertions about the outcome.

In a dedicated Python environment run `python -m pip install playwright` followed by `python -m playwright install chromium`. To use an existing compatible browser, point `CHROMIUM_PATH` at its executable.

Save this as `check_filters.py`. The HTML inside the triple quotes is the whole test page and runs locally. A locator finds a control. An assertion checks what happened after the selection. Run `python check_filters.py` from the directory containing the file.

```python
import os
from playwright.sync_api import sync_playwright, expect

html = """
<label>Month<select id="month"><option>June</option><option>July</option></select></label>
<label>Topic<select id="topic"><option>All</option><option>Java</option></select></label>
<p role="status">All</p>
<script>
const topic = document.getElementById('topic');
topic.onchange = () => document.querySelector('p').textContent = topic.value;
</script>
"""
with sync_playwright() as pw:
    path = os.environ.get("CHROMIUM_PATH")
    browser = pw.chromium.launch(executable_path=path)
    page = browser.new_page()
    page.set_content(html)
    print("matches", page.locator("select").count())
    page.get_by_role("combobox", name="Topic", exact=True).select_option("Java")
    expect(page.get_by_role("status")).to_have_text("Java")
    expect(page.get_by_label("Month")).to_have_value("June")
    browser.close()
```

The terminal prints `matches 2` before the script selects anything. Wait for the process to finish successfully. That tells you both assertions passed. There is no separate success message. The selection uses [role and accessible name](https://playwright.dev/python/docs/locators) to find Topic. The first assertion reads the displayed result. The second confirms that the month stayed put. A changed input value and an applied filter are separate events.

## Give the patch two extra trials

Swap the two complete label lines in the HTML. The script should still pass. A patch based on the position of the control can now pick the wrong one. Now rename the Topic label to Category. Expect the lookup to fail. Confirm the intended product wording before updating the test.

Restore the Topic label and the original order, then replace `topic.value` at the end of the event handler with the constant `"All"`. The dropdown still selects Java, yet the status stays unchanged. Expect the first assertion to time out. Restore the handler and run once more.

In a multilingual interface, use names in the active language. If two regions each have a Topic control, locate the named region first and search within it.

[Download the practice files](/downloads/java-ai-practice-20261221.zip) · `check_filters.py`

## Reflection

I’d save the “two matches” error for the next person who edits the page. I used to check the topic alone. Now I also look to see whether June is still there. A change of subject is hardly a reason to turn the calendar page.

## A question to consider

On the sample page, select July and change the topic from All to Java and back to All. What would you check after each change to rule out a results panel that showed All the whole time?
