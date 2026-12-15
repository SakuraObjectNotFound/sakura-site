---
title: "ONNX CumSum：1 维"
description: "输入只动一格，输出却有 3 处跟着起身。ONNX CumSum（opset 14，test_cumsum_1d）中，x 展平后下标 2 处的值从 3 改为 4。"
pubDate: 2026-11-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

轴和方向决定后续哪些位置继承本次改动。

把输入 `x` 展平后，将索引 2 处的值从 `3` 改为 `4`。输出 `y` 有 3 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float64` | `[5]` | `1, 2, 3, 4` |
| `axis` | `int32` | `[]` | `0` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_cumsum_1d", 2)
```

## 输出结果

```text
x[flat 2]: 3 -> 4
y: [5] -> [5]
changed = 3
first [2]: 6 -> 7
```

## 换一个输入位置

```python
probe("test_cumsum_1d", 0)
```

```text
x[flat 0]: 1 -> 2
y: [5] -> [5]
changed = 5
first [0]: 1 -> 2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_cumsum_1d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_cumsum_1d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX CumSum：2 维 轴 1](/zh/blog/ai-onnx-cumsum-2d-axis-1/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

每次都重新加载 `CumSum` 的原始输入。改 `x` 的展平索引 2（`3` 到 `4`），`y` 有 3 项变化。改索引 0（`1` 到 `2`），变化的有 5 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_cumsum_1d` 中，若把索引 2 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
