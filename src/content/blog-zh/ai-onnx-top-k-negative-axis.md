---
title: "ONNX TopK：负轴"
description: "在 ONNX 11 号算子集中观察选择前 K 项。固定 test_top_k_negative_axis 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-03-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

同时看分数和下标，尤其是并列分数。

把输入 `x` 展平后，将索引 6 处的值从 `6` 改为 `7`。输出 `values` 有 1 个位置的数值发生变化。输出 `indices` 有 2 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4]` | `0, 1, 2, 3` |
| `k` | `int64` | `[1]` | `3` |

模型显式指定的属性为 `{"axis": -1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_top_k_negative_axis", 6)
```

## 输出结果

```text
x[flat 6]: 6 -> 7
values: [3, 3] -> [3, 3]
changed = 1
first [1, 1]: 6 -> 7
indices: [3, 3] -> [3, 3]
changed = 2
first [1, 0]: 3 -> 2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_top_k_negative_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_top_k_negative_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX TopK：选择前 K 项的单点扰动](/zh/blog/ai-onnx-top-k/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感
我会先在输出 `values` 的 `[1, 1]` 设检查点。该位置从 `6` 变到 `7`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`values` 有 8 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
