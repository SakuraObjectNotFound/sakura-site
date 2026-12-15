---
title: "ONNX GreaterOrEqual：均分"
description: "在 ONNX GreaterOrEqual 的 test_greater_equal 样例里，x 展平后下标 30 处的值从 0.1549474 改为 1.154947，其余输入不动。输出集体保密，容差之外找不到一条线索。"
pubDate: 2026-08-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

恰好等于门槛已经满足比较条件。

把输入 `x` 展平后，将索引 30 处的值从 `0.1549474` 改为 `1.154947`。输出 `greater_equal` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `y` | `float32` | `[3, 4, 5]` | `-0.6724604, -0.3595532, -0.8131463, -1.726283` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_greater_equal", 30)
```

## 输出结果

```text
x[flat 30]: 0.1549474 -> 1.154947
greater_equal: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## 换一个输入位置

```python
probe("test_greater_equal", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
greater_equal: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_greater_equal](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_greater_equal)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX GreaterOrEqual：均分 广播](/zh/blog/ai-onnx-greater-equal-bcast/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

在 `GreaterOrEqual` 中，一次把 `0.1549474` 改成 `1.154947`，另一次把 `1.764052` 改成 `2.764052`，`greater_equal` 都没有出现超出容差的差异。样本只覆盖了索引 30 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

还有一组可以对照的输入。本例是 `float32 [3, 4, 5], float32 [3, 4, 5]`，[`test_greater_equal_bcast`](/zh/blog/ai-onnx-greater-equal-bcast/) 用的是 `float32 [3, 4, 5], float32 [5]`。两边都按展平索引改值，先把索引还原成坐标再比较。

## 思考

读一遍 `test_greater_equal` 的输入表。想让 `greater_equal` 至少有一处可见变化，你会先改哪个值？为什么？
