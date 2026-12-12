---
title: "ONNX ReduceLogSum：负轴"
description: "在 ONNX 18 号算子集中观察和的对数。固定 test_reduce_log_sum_negative_axes 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-09-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

沿指定轴求和之后才取对数。

把输入 `data` 展平后，将索引 30 处的值从 `0.2645556` 改为 `1.264556`。输出 `reduced` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `axes` | `int64` | `[1]` | `-2` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_log_sum_negative_axes", 30)
```

## 输出结果

```text
data[flat 30]: 0.2645556 -> 1.264556
reduced: [3, 1, 5] -> [3, 1, 5]
changed = 1
first [1, 0, 0]: 0.9165829 -> 1.252972
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_reduce_log_sum_negative_axes](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_log_sum_negative_axes)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ReduceLogSum：升序 轴组](/zh/blog/ai-onnx-reduce-log-sum-asc-axes/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感
我会先在输出 `reduced` 的 `[1, 0, 0]` 设检查点。该位置从 `0.9165829` 变到 `1.252972`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`reduced` 有 14 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
