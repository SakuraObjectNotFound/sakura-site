---
title: "ONNX Hardmax：使用默认轴"
description: "一处小改动，在输出端收到了 2 份回信。ONNX Hardmax（opset 13，test_hardmax_default_axis）中，x 展平后下标 30 处的值从 0.1549474 改为 1.154947。"
pubDate: 2026-06-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

分数变化后，获胜位置的独热掩码也可能保持不变。

把输入 `x` 展平后，将索引 30 处的值从 `0.1549474` 改为 `1.154947`。输出 `y` 有 2 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_hardmax_default_axis", 30)
```

## 输出结果

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 2
first [1, 2, 0]: 0 -> 1
```

## 换一个输入位置

```python
probe("test_hardmax_default_axis", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 2
first [0, 0, 0]: 0 -> 1
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_hardmax_default_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_hardmax_default_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Hardmax：轴 1](/zh/blog/ai-onnx-hardmax-axis-1/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

在 `Hardmax` 中分别改动 `x` 的展平索引 30 和 0，`y` 各有 2 项变化，最先报告的坐标分别是 `[1, 2, 0]` 和 `[0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

对照 [`test_hardmax_negative_axis`](/zh/blog/ai-onnx-hardmax-negative-axis/) 时，我会先核对 `axis`。本例省略了这一项，对照例中为 `-1`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_hardmax_default_axis` 里，若只记录 `first`，能判断这两组各 2 个位置有多少处重叠吗？还需要保存哪些索引？
