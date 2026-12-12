---
title: "ONNX Reshape：重排 全部 维度"
description: "在 ONNX 23 号算子集中观察重排形状。固定 test_reshape_reordered_all_dims 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-01-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

合法的目标形状会保留展平后的元素顺序。

把输入 `data` 展平后，将索引 12 处的值从 `0.5680445` 改为 `1.568045`。输出 `reshaped` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[2, 3, 4]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `shape` | `int64` | `[3]` | `4, 2, 3` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reshape_reordered_all_dims", 12)
```

## 输出结果

```text
data[flat 12]: 0.5680445 -> 1.568045
reshaped: [4, 2, 3] -> [4, 2, 3]
changed = 1
first [2, 0, 0]: 0.5680445 -> 1.568045
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_reshape_reordered_all_dims](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reshape_reordered_all_dims)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Reshape：一 维度](/zh/blog/ai-onnx-reshape-one-dim/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感
我会先在输出 `reshaped` 的 `[2, 0, 0]` 设检查点。该位置从 `0.5680445` 变到 `1.568045`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`reshaped` 有 23 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
