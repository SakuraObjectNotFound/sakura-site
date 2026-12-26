---
title: "写代码的助手更省词了，修好一个问题却更贵？"
description: "给两组代码修复实验补上失败尝试的输出，算清三个分母和打平条件。"
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
ai: {"kind":"lab"}
tags: ["AI 实践","Python","Coding agents","Evaluation"]
featured: false
draft: false
---

两组助手各领四张相同的工单。A 每次成功平均输出 800 个 token，B 只输出 500 个。团队每天要交付一批通过测试的修复，你会把预算按哪个数填？

[编码环境适配器的介绍](https://huggingface.co/blog/harness-adapters-at-scale)和[后续的 Qwen4 实验](https://huggingface.co/blog/qwen4-harness-adapters)把任务结果与生成量放在一起讨论。下面另造四张工单，把失败那部分账单摊开。这里统一按输出量计，价格、输入缓存和机器时间留到接入实际服务时再换算。

## 把通过和消耗分两列

| 工单 | A | B |
| --- | --- | --- |
| 1 | 通过，800 | 通过，500 |
| 2 | 通过，800 | 通过，500 |
| 3 | 通过，800 | 失败，800 |
| 4 | 失败，600 | 失败，800 |

保存为 `cost_per_fix.py`，执行 `python cost_per_fix.py`。每对数字中，第一项表示测试是否通过，第二项表示这张工单的全部输出量。

```python
runs = {
    "A": [(1, 800), (1, 800), (1, 800), (0, 600)],
    "B": [(1, 500), (1, 500), (0, 800), (0, 800)],
}
for name, rows in runs.items():
    solved = sum(ok for ok, _ in rows)
    total = sum(tokens for _, tokens in rows)
    winners = sum(tokens for ok, tokens in rows if ok)
    print(name, solved, total,
          winners / solved if solved else None,
          total / solved if solved else None)
print("B at break-even", 2 * 1000 - 1000)
```

A 共用 3000，修好 3 张，平均每张交付承担 1000。B 共用 2600，修好 2 张，每张承担 1300。B 整批输出更少，交付也少了一张。若只看成功记录，就会漏记 B 在另外两张工单上花掉的 1600。两个指标甚至会把排序颠倒。只看成功工单，B 少用 37.5% 的输出 token。把失败计入这批交付，B 每张修复反而多用 30%。

## 还差多少才能打平

保持 B 的两个成功样本不变。要追平每张 1000 的目标，两张交付允许花 2000。扣去已经用掉的 1000，两次失败合计还可花 1000，需要比现在少 600。

另一个选择是改善通过率。若同样 2600 的总量能交付 3 张，每张约为 866.7。实际评测里要给每张工单固定验收规则和尝试上限，重试的输出并回原工单，最后只算一次成功。若整组都失败，报告通过数为零，每张交付的成本留空。

[下载本期练习源码](/downloads/java-ai-practice-20261221.zip) · `cost_per_fix.py`

## 读后有感

看到「每个成功任务」时，我先在表格里找失败的那两行。它们还在不在分子里，决定了这个数能否拿去排预算。

## 思考

若四张工单里有一张是必须当天完成的发布阻塞项，光靠平均每次交付的消耗还缺什么信息？
