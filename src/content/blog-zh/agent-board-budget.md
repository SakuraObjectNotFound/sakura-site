---
title: "让四个智能体开会，先给它们一张运费单"
description: "同一笔预算分给单人、独立投票和共享留言板三组。用一次虚构的邮费核算检查信息传递和集体误判。"
pubDate: "2026-12-20"
updatedDate: "2026-12-26"
firstPublished: "2026-12-20"
ai: {"kind":"lab"}
tags: ["AI 实践","Multi-agent","Python","Evaluation"]
featured: false
draft: false
---

包裹重 4 千克，收件地址已标为偏远地区。首千克 12 元，此后每千克 2 元，偏远地区另加 5 元。四个助手中有三个报出 18 元。你要相信多数票，还是先问它们读到了运费表的哪一行？

Hugging Face 的[第一篇多智能体实验](https://huggingface.co/blog/training-swarms)让参与者各自持有一部分信息，[后续实验](https://huggingface.co/blog/training-swarms-part-2)把单个智能体、独立投票和允许留言的团队放在相同生成预算下观察。下面的运费单是一个能手算的课堂版本。

## 把“能不能看见”写进题目

先做信息完整的一轮。每位助手都能看到报价规则、包裹重量和偏远地区标记。然后做信息分散的一轮，把附加费规则交给一人，把地址标记交给另一人。请保留两轮各自的输入。信息分散时，独立答题的人可能缺少必要条件，这一轮专门考察信息传递。

留言板上的每句话都要有出处，例如“运费表第 3 行写明偏远地区加 5 元”。最终报价另交一行算式。记录谁最先提到附加费，以及谁读到它以后改了数。

## 把投票规则也写成代码

把下面的代码保存为 `board_score.py`，在文件所在目录用 Python 3 执行 `python board_score.py`。四组报价已经写在 `trials` 里，脚本只负责计票，不会调用模型。留言板组每人有 80 个 token 写摘要，另有 220 个写结论。

```python
from collections import Counter

def vote(answers):
    top = Counter(answers).most_common()
    if len(top) > 1 and top[0][1] == top[1][1]:
        return None
    return top[0][0]

expected = 12 + 3 * 2 + 5
trials = {
    "solo": ([23], 1200),
    "vote": ([18, 18, 23, 18], 4 * 300),
    "board": ([23, 23, 18, 23], 4 * (80 + 220)),
    "tie": ([23, 18, 18, 23], 4 * 300),
}
for name, (answers, budget) in trials.items():
    result = vote(answers)
    print(name, budget, result, result == expected)
```

对照 `vote 1200 18 False` 和 `board 1200 23 True`。同样的生成预算，独立投票选了 18，留言板组选了正确的 23。最后一行 `tie 1200 None False` 里，两种报价各得两票。`None` 表示没人胜出，得交给人复核。这里的答案是为了检验计分器而设，比较真实效果时要换多组重量和地址，把错误附加费也放进干扰材料中。这里的 1,200 是每组允许生成的 token 总量。留言板组还要读其他人的消息，比较费用时，别忘了另计这些输入。

[下载本期练习源码](/downloads/java-ai-practice-20261220.zip) · `board_score.py`

## 读后有感

三个 18 元，票数赢得很漂亮。可偏远地区那 5 元附加费又不参加投票。我想把收件地址和价目表上写着加收条件的那一行挨着放，再看谁会把报价改成 23 元。

## 思考

假如留言板第一条说“本周免附加费”，你会去哪里核实，再决定要不要照着报价？
