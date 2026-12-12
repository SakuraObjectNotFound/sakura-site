---
title: "ONNX LayerNormalization：2 维 轴 1"
description: "在 ONNX 17 号算子集中观察层归一化。固定 test_layer_normalization_2d_axis1 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-05-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

轴决定哪些维度共同计算统计量。

把输入 `X` 展平后，将索引 6 处的值从 `0.9500884` 改为 `1.950089`。输出 `Y` 有 4 个位置的数值发生变化。输出 `Mean` 有 1 个位置的数值发生变化。输出 `InvStdDev` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[3, 4]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `W` | `float32` | `[4]` | `-0.6724604, -0.3595532, -0.8131463, -1.726283` |
| `B` | `float32` | `[4]` | `0.1774261, -0.4017809, -1.630198, 0.4627823` |

模型显式指定的属性为 `{"axis": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_layer_normalization_2d_axis1", 6)
```

## 输出结果

```text
X[flat 6]: 0.9500884 -> 1.950089
Y: [3, 4] -> [3, 4]
changed = 4
first [1, 0]: -0.7234887 -> -0.4550258
Mean: [3, 1] -> [3, 1]
changed = 1
first [1, 0]: 0.4222528 -> 0.6722529
InvStdDev: [3, 1] -> [3, 1]
changed = 1
first [1, 0]: 0.9269525 -> 0.786832
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_layer_normalization_2d_axis1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_layer_normalization_2d_axis1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感
我会先在输出 `Y` 的 `[1, 0]` 设检查点。该位置从 `-0.7234887` 变到 `-0.4550258`，同一输出共有 4 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`Y` 有 8 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
