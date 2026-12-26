---
title: "给 AI 代码审查员一份能复现的工单"
description: "从一次发货标签改动开始，让助手提交触发输入、调用路径和失败断言。用三份订单判断哪些审查意见值得采纳。"
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
ai: {"kind":"roles"}
tags: ["AI 实践","Code review","Python","Codex"]
featured: false
draft: false
---

拉取请求里只有一行变化。开发者把寄件人名称的选择逻辑缩短了一半，说明里写着“简化默认值”。评审意见很快冒出来，有人讨论函数名，有人说空值可能有问题。你负责决定这次改动能否合并。

[Qodo 的实践记录](https://openai.com/business/customer-stories/qodo)讨论开发者会实际处理哪些发现。[Meesho 的案例](https://openai.com/business/customer-stories/meesho-code-review-codex)介绍了如何沿调用关系核查意见，把风险较高的改动交还工程师。把这两个动作放进一道面试题，候选人要交付的是一张别人拿来就能复查的工单。

## 先给业务约定，再给差异

样例系统允许寄件人主动留空显示名。只有缺少 `alias` 字段时才回退到姓名。接口保证传入的字段值都是字符串。把这三句话和下面两个函数交给助手，先遮住订单列表。

> 请沿着订单到标签的路径审查这次修改。每条意见都带一份最小输入、旧值、新值、被影响的业务约定和一条可运行断言。遇到需要产品确认的假设，单独列出。

```python
def old_label(order):
    return order["alias"] if "alias" in order else order["name"]

def proposed_label(order):
    return order.get("alias") or order["name"]

orders = [
    {"name": "Lin"},
    {"name": "Lin", "alias": "L"},
    {"name": "Lin", "alias": ""},
]
for i, order in enumerate(orders):
    expected = old_label(order)
    actual = proposed_label(order)
    print(i, repr(expected), repr(actual), expected == actual)
```

## 从第三个订单开始面试

轮到你复查时，把订单列表和循环也一起保存到 `review_case.py`，执行 `python review_case.py`。前两行末尾都是 `True`。最后一行 `2 '' 'Lin' False` 里的 2 是从零开始的下标，对应第三个订单。旧逻辑保留了空字符串，新逻辑却填进了 Lin。

读到 `or` 时停一停。左边的 `order.get("alias")` 确实拿到了空字符串。可空字符串在这个判断里算假，Python 接着去取右边的 `order["name"]`，这才把 Lin 印了上去。

一张足够清楚的工单可以这样写。“订单有 alias 字段且值为空。标签生成时回填了姓名。按当前约定应保留空白。回归断言为 `assert proposed_label(orders[2]) == ""`。”

把函数体换成 `return order.get("alias", order["name"])`，三份样本就都能通过。这个修法依赖姓名字段一定存在，因为在 `get` 判断有没有别名之前，Python 已经要先算出作为备用值传给它的 `order["name"]`。再加 `{"alias": "L"}`。原函数返回 `"L"`，这个简写却会抛出 `KeyError`。若业务允许缺少姓名，保留原来的按键存在性分支。

[下载本期练习源码](/downloads/java-ai-practice-20261220.zip) · `review_case.py`

## 读后有感

别名 L 都站在柜台前了，程序还非要把备用的那位也叫来。偏偏这张单没留姓名。读到那个 `KeyError`，我才觉得“用不着”跟“没去找”还真是两码事。

## 思考

假设业务允许只交一项 `{"alias":""}`，连姓名也没留。旧函数和两种简写，哪一个能按约定印出空白？另外两种各在哪一步去找了姓名？
