---
title: "网页多了一个下拉框，怎样让 AI 修好测试又点对地方？"
description: "用 Playwright 重现后台筛选器变成两个的故障，分别检查主题是否更新、月份是否保持原值。"
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
ai: {"kind":"guide","topic":"evaluation"}
tags: ["使用教程","Playwright","Testing","Python"]
featured: false
draft: false
---

本站选题库原先只有一个主题下拉框。加上月份归档后，原有的测试在选择主题时停了下来。错误消息说定位器匹配到了两个元素。这条报错其实挺有用，它指出了测试里藏着的一个前提。

[Momentic 的案例](https://openai.com/business/customer-stories/momentic)谈到产品变化后如何维护浏览器测试，[CodeRabbit 的设计实践](https://openai.com/business/customer-stories/coderabbit-design-production-codex)则描述了设计人员参与代码交付的过程。下面把本站遇到的问题缩到一个本地页面。任何人都可以运行，练习用不到站长账号。

## 给助手一份可核对的要求

> 选择 Java 主题。月份保留 June。结果区域应显示 Java。月份框和主题框以后可能调换位置。请先报告旧定位器匹配的元素数量，再提交修复和两条结果断言。

在独立 Python 环境运行 `python -m pip install playwright`，再执行 `python -m playwright install chromium`。已有可用浏览器时，可以把环境变量 `CHROMIUM_PATH` 指向其可执行文件。

把下面的内容存为 `check_filters.py`。三引号里的 HTML 就是这次要打开的小网页，可以在本地跑。定位器负责找到控件，断言负责检查点完以后的结果。在文件所在目录运行 `python check_filters.py`。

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

终端先显示 `matches 2`。这时脚本只数完了下拉框，还没选中任何一项。等程序正常结束，两条断言才都算通过。成功时不会另打一行“通过”。选择操作使用[角色和可访问名称](https://playwright.dev/python/docs/locators)定位 Topic。第一个断言读取展示结果，第二个确认月份保留原值。输入控件的值改变和页面真正应用筛选是两件事。

## 再给补丁出两道题

把 HTML 里的两行 label 整行互换，脚本仍应通过。如果助手用第几个元素来定位，这一步就可能选错控件。再把 Topic 的标签改成 Category，测试应在定位时失败。先确认产品是否真的改名，再决定要不要更新断言。

把 Category 改回 Topic，并恢复原顺序后，把事件处理函数最后的 `topic.value` 改成固定的 `"All"`。下拉框仍然会选中 Java，状态区域却没有更新，第一条断言应当超时。还原后再跑一次。

多语言站点需要按界面语言提供对应的控件名称。若两个区域恰好都叫「主题」，先用区域名称缩小范围，再查找其内部的下拉框。

[下载本期练习源码](/downloads/java-ai-practice-20261221.zip) · `check_filters.py`

## 读后有感

“找到了两个”这句报错挺有用，我想把它留给下一位改页面的人。以前光看主题就够了，现在还得顺便瞧一眼六月有没有留在原地。换个主题，总不该顺手翻一页日历。

## 思考

在示例页把月份选成 July，主题从 All 换到 Java 再换回 All。每次切换后，你会核对哪几处，才能排除结果一直没变的可能？
