---
title: "中英文助手都得了 75 分，为什么还要重测？"
description: "给双语客服做四组配对测试，用 Python 找出只在一种语言里出错的订单，并把执行结果与语气评分分开。"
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

在测试环境里固定库存、订单状态和可用工具。每种语言都从初始状态开始，上一轮调用过的工具不能改变下一轮的订单。

## 揭开模拟记录

每一行依次是编号、预期动作、中文实际动作、英文实际动作。把代码保存为 `paired_cases.py`，用 Python 3 运行。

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

程序列出 C 和 D，末行是 `both 2 of 4`。按单一语言算各有 75%，同一意图双语均通过的比例只有 50%。先回看 C，询价被执行成取消，比 D 的暂存更需要优先处理。C 和 D 都只有一种语言通过，这类订单占 `2 / 4 = 50%`，恰好等于双语同时通过的比例。再加一张要求拆单的订单。假设中文版执行取消，英文版只做暂存，两个动作虽然不同，却都没通过。两项比例的分母都变成 5，分子都还是 2。

再为同一批输入加一张语言评分表。记录称谓是否合适、承诺是否清楚。任务执行依据模拟工具的调用记录打分。即使回复十分礼貌，动作越权的订单也要单列。

[下载本期练习源码](/downloads/java-ai-practice-20261220.zip) · `paired_cases.py`

## 读后有感

C 只想问问运费，中文那边却把订单取消了。两张 75% 的成绩单读起来都比这条消息轻松。我会把 C 这个编号留给它，哪天换成一句方言、加点停顿，还能认出这是同一位只想问价的顾客。

## 思考

把“我先问问运费”换成你平常说话的方式。哪几个字最能让客服听出你还没打算取消订单？
