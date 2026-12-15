---
title: "ONNX Hardmax：轴 1"
description: "ONNX Hardmax（opset 13，test_hardmax_axis_1）中，x 展平后下标 30 处的值从 0.1549474 改为 1.154947。找不同有点费眼睛，这一轮输出共变了 2 处。"
pubDate: 2026-03-23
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

模型显式指定的属性为 `{"axis": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_hardmax_axis_1", 30)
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
probe("test_hardmax_axis_1", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_hardmax_axis_1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_hardmax_axis_1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Hardmax：负轴](/zh/blog/ai-onnx-hardmax-negative-axis/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

每次都重新加载 `Hardmax` 的原始输入。改 `x` 的展平索引 30（`0.1549474` 到 `1.154947`），`y` 有 2 项变化。改索引 0（`1.764052` 到 `2.764052`），没有一项变化。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_hardmax_axis_1` 中，若把索引 30 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
