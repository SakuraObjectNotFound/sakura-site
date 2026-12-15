---
title: "ONNX Slice：按负步长切片"
description: "ONNX Slice（opset 13，test_slice_neg_steps）中，x 展平后下标 500 处的值从 0.3827324 改为 1.382732。动过的输入能躲过检查吗？这次输出差异都在容差内。"
pubDate: 2026-05-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

选区外元素的改动无法传到结果。

把输入 `x` 展平后，将索引 500 处的值从 `0.3827324` 改为 `1.382732`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[20, 10, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `starts` | `int64` | `[3]` | `20, 10, 4` |
| `ends` | `int64` | `[3]` | `0, 0, 1` |
| `axes` | `int64` | `[3]` | `0, 1, 2` |
| `steps` | `int64` | `[3]` | `-1, -3, -2` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_slice_neg_steps", 500)
```

## 输出结果

```text
x[flat 500]: 0.3827324 -> 1.382732
y: [19, 3, 2] -> [19, 3, 2]
changed = 0
```

## 换一个输入位置

```python
probe("test_slice_neg_steps", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [19, 3, 2] -> [19, 3, 2]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_slice_neg_steps](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_slice_neg_steps)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Slice：负值](/zh/blog/ai-onnx-slice-neg/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

在 `Slice` 中，一次把 `0.3827324` 改成 `1.382732`，另一次把 `1.764052` 改成 `2.764052`，`y` 都没有出现超出容差的差异。样本只覆盖了索引 500 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

还有一组可以对照的输入。本例是 `float32 [20, 10, 5], int64 [3], int64 [3], int64 [3], int64 [3]`，[`test_slice_negative_axes`](/zh/blog/ai-onnx-slice-negative-axes/) 用的是 `float32 [20, 10, 5], int64 [3], int64 [3], int64 [3]`。两边都按展平索引改值，先把索引还原成坐标再比较。

## 思考

读一遍 `test_slice_neg_steps` 的输入表。想让 `y` 至少有一处可见变化，你会先改哪个值？为什么？
