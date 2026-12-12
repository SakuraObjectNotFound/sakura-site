---
title: "ONNX CumSum：1 维"
description: "在 ONNX 14 号算子集中观察累积和。固定 test_cumsum_1d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_cumsum_1d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_cumsum_1d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX CumSum：2 维 轴 1](/zh/blog/ai-onnx-cumsum-2d-axis-1/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感
我会先在输出 `y` 的 `[2]` 设检查点。该位置从 `6` 变到 `7`，同一输出共有 3 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`y` 有 2 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
