---
title: "ONNX CumSum：2 维 负轴"
description: "在 ONNX 14 号算子集中观察累积和。固定 test_cumsum_2d_negative_axis 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-05-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

轴和方向决定后续哪些位置继承本次改动。

把输入 `x` 展平后，将索引 3 处的值从 `4` 改为 `5`。输出 `y` 有 3 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float64` | `[2, 3]` | `1, 2, 3, 4` |
| `axis` | `int32` | `[]` | `-1` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_cumsum_2d_negative_axis", 3)
```

## 输出结果

```text
x[flat 3]: 4 -> 5
y: [2, 3] -> [2, 3]
changed = 3
first [1, 0]: 4 -> 5
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_cumsum_2d_negative_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_cumsum_2d_negative_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX CumSum：2 维 轴 0](/zh/blog/ai-onnx-cumsum-2d-axis-0/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感
我会先在输出 `y` 的 `[1, 0]` 设检查点。该位置从 `4` 变到 `5`，同一输出共有 3 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`y` 有 3 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
