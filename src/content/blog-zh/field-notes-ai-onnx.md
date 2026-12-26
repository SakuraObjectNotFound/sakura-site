---
title: "只改一个数，为什么三个概率都变了？"
description: "只改变三个分数中的一个，手算两轮 Softmax，再对照 ONNX 的三个输出。"
pubDate: "2026-12-12"
updatedDate: "2026-12-26"
tags: ["ONNX", "AI Engineering", "Testing"]
draft: false
featured: false
ai: {"kind": "guide", "topic": "evaluation"}
---

检索服务给三段材料打了分，结果依次为 `-1, 0, 1`。第二段补上关键词后，分数从 0 涨到 1。回归日志里最先报出差异的却是第一段。要排查错位，先把分母写出来。

## 把每一步摊开看

对一行三个分数取指数，再分别除以这一行的指数之和。原来的分母约为 4.08616。中间一项变大后，分母约为 5.80444。第一项的分子没变，除数却变大了。实际分数若很大，先把每项都减去本行最大分数，再求指数。分子和分母同时乘以同一个因子，结果不变，还能避免直接计算大正数的指数时溢出。

这一步用 Python 3 自带的 `math` 就能算，不用先装 ONNX。把代码存成 `scores.py`，执行 `python scores.py`。两行输出分别对应改分前和改分后，先盯着每行的第一个数。

```python
from math import exp

for scores in [(-1, 0, 1), (-1, 1, 1)]:
    weights = [exp(x) for x in scores]
    print([round(w / sum(weights), 6) for w in weights])
```

```text
[0.090031, 0.244728, 0.665241]
[0.063379, 0.468311, 0.468311]
```

第三项的分数也没动。它和第二项现在同分，两个概率应该相等。这给了我们一个独立于小数位数的检查条件。

## 对照真实算子

打开 [ONNX 的三项样本](/zh/labs/ai-onnx/?case=ai-onnx-softmax-example)，看 `x[flat 1]` 和 `first [0, 0]` 两行。前者是我们改动的输入，后者是按数组顺序遇到的第一处输出差异。再看 `changed = 3`，这一行的三个值都变了。

把样本扩成两行，第二行复制原始分数。沿最后一维计算，只改第一行的中间值。若第二行也变了，就检查归一化轴和批次形状。这个测试能把同一行内的正常联动和跨行串扰分开。

[ONNX · Softmax](https://onnx.ai/onnx/operators/onnx__Softmax.html)

## 如果日志只保留第一名

原来的最高分在第三列。修改以后第二列和第三列同分。如果取第一个最大值，获胜下标从 2 变成 1。如果取最后一个，仍是 2。两份日志会对“预测有没有改变”给出相反结论。

在[两个 ArgMax 样本](/zh/labs/ai-onnx/?case=ai-onnx-argmax-keepdims-example&with=ai-onnx-argmax-keepdims-example-select-last-index#inspect)里先读第一行输入。一个是 `[2, 1]`，另一个是 `[2, 2]`。要单独验证平局规则，须把两边都固定为第二个输入，保持轴为 1，再切换 `select_last_index`。

## 读后有感

明明动的是第二个分数，最先报变化的却是第一项。换我看日志，也得停一下。我想在那两行概率旁边加一列，写上各自的分母，约为 4.08616 和 5.80444。第一项的分子没动，除数大了，它分到的概率就从约 0.090 降到了 0.063。

## 思考

回到最初的三个分数 −1、0、1。每项都加 10，哪一项排第一？它分到的概率会变吗？
