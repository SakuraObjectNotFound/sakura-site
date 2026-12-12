---
title: "ONNX DequantizeLinear：轴"
description: "在 ONNX 23 号算子集中观察线性反量化。固定 test_dequantizelinear_axis 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-06-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

固定尺度时，相邻编码在输出中通常相差一个尺度步长。

把输入 `x` 展平后，将索引 9 处的值从 `87` 改为 `88`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `uint8` | `[1, 3, 3, 2]` | `3, 89, 34, 200` |
| `x_scale` | `float32` | `[3]` | `2, 4, 5` |
| `x_zero_point` | `uint8` | `[3]` | `84, 24, 196` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_dequantizelinear_axis", 9)
```

## 输出结果

```text
x[flat 9]: 87 -> 88
y: [1, 3, 3, 2] -> [1, 3, 3, 2]
changed = 1
first [0, 1, 1, 1]: 252 -> 256
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_dequantizelinear_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_dequantizelinear_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX DequantizeLinear：e4m3fn](/zh/blog/ai-onnx-dequantizelinear-e4m3fn/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感
我会先在输出 `y` 的 `[0, 1, 1, 1]` 设检查点。该位置从 `252` 变到 `256`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`y` 有 17 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
