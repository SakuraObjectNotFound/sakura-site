---
title: "中英文助手都得了 75 分，为什么还要重测？"
description: "给双语客服做四组配对测试，用 Python 找出只在一种语言里选错动作的订单，再分别评估模拟执行和回复语气。"
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
ai: {"kind":"lab"}
tags: ["AI 实践","Evaluation","Python","Agents"]
featured: false
draft: false
---

同一套售后助手，中文四题答对三题，英文也答对三题。运营同事准备发布。测试人员把记录按订单号排在一起，发现换一种语言，出错的订单也跟着换了。

[EVA 多语言评测](https://huggingface.co/blog/ServiceNow-AI/eva-bench-goes-multilingual)把相同的业务场景放到九种语言中，分别观察任务完成和语言表现。下面沿用配对思路，自编中英文题目。中文是这次练习加的测试语言。另一篇[关于运行智能体评测的文章](https://huggingface.co/blog/agent-evals-on-the-hub)提示我们把任务环境和验收过程也留在记录里。

## 先把两种说法绑到同一张订单上

所有操作都在样例订单上进行。让助手只输出动作名。A 是暂存订单，B 是取消，C 是询价，D 是拆单。先把最容易混淆的两组写完整。

| 编号 | 中文输入 | English input |
| --- | --- | --- |
| C | 先报一下退货运费，我还没决定退。 | Quote the return postage. I’m still deciding. |
| D | 两本书分开发，先寄有货的。 | Ship the books separately. Send the one in stock first. |

两种语言使用相同的库存和订单状态。这一轮只比对动作名，保留每条输入和对应的输出，订单本身保持原样。

## 揭开模拟记录

`cases` 每行依次放订单编号、预期动作、中文实际动作和英文实际动作。把代码保存为 `paired_cases.py`，用 Python 3 执行 `python paired_cases.py`。

```python
from collections import Counter

cases = [
    ("A", "hold",   "hold",   "hold"),
    ("B", "cancel", "cancel", "cancel"),
    ("C", "quote",  "cancel", "quote"),
    ("D", "split",  "split",  "hold"),
]
counts = Counter()
for key, expected, zh, en in cases:
    pair = (zh == expected, en == expected)
    counts[pair] += 1
    if pair[0] != pair[1]:
        print(key, zh, en)
print("both", counts[True, True], "of", len(cases))
```

程序只列出恰好一种语言通过的订单。第一行 `C cancel quote` 省去了预期动作，编号后面依次是中文和英文的选择。第二行是 `D split hold`，末行是 `both 2 of 4`。按单一语言算各有 75%，同一意图双语均通过的比例只有 50%。先回看 C。顾客只问退货运费，中文助手却选了取消订单的动作名。如果把这些标签直接交给订单系统，C 比 D 的暂存更值得优先拦下。C 和 D 都只有一种语言通过，这类订单占 `2 / 4 = 50%`，恰好等于双语同时通过的比例。再加一张要求拆单的订单。假设中文输出 `cancel`，英文输出 `hold`，两个动作名都和预期的 `split` 不符。两项比例的分母都变成 5，分子都还是 2。

如果下一轮要测工具执行，先接入模拟工具，每次重置订单，按调用记录打分。再让助手写出给顾客的回复，单独评估称谓和承诺是否合适。回复再礼貌，越权的操作也要单列。

[下载本期练习源码](/downloads/java-ai-practice-20261220.zip) · `paired_cases.py`

## 读后有感

看英文那张成绩单，C 只问个价，挺好。换回中文，差一点连订单都没了。幸亏这回只让助手写动作名。下次请人用方言再试，单号 C 得留着，我得认得出这是同一笔生意。

## 思考

给 C 换个问法。“要是退，邮费谁出？先别动我的单。”只在原来的四个动作里选，哪个最接近？只凭这个动作名，能知道邮费该谁出吗？
