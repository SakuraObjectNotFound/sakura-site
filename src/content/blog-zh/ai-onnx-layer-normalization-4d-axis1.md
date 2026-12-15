---
title: "ONNX LayerNormalization：沿轴 1 处理 4 维张量"
description: "一处小改动，在输出端收到了 61 份回信。在 ONNX LayerNormalization 的 test_layer_normalization_4d_axis1 样例里，X 展平后下标 60 处的值从 -0.6724604 改为 0.3275396，其余输入不动。"
pubDate: 2026-06-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

轴决定哪些维度共同计算统计量。

把输入 `X` 展平后，将索引 60 处的值从 `-0.6724604` 改为 `0.3275396`。输出 `Y` 有 59 个位置的数值发生变化。输出 `Mean` 有 1 个位置的数值发生变化。输出 `InvStdDev` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[2, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `W` | `float32` | `[3, 4, 5]` | `-1.550429, 0.4173188, -0.9443685, 0.2381032` |
| `B` | `float32` | `[3, 4, 5]` | `-0.9327409, -1.263068, 0.4524891, 0.09789614` |

模型显式指定的属性为 `{"axis": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_layer_normalization_4d_axis1", 60)
```

## 输出结果

```text
X[flat 60]: -0.6724604 -> 0.3275396
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 59
first [1, 0, 0, 0]: 0.3668126 -> -1.118443
Mean: [2, 1, 1, 1] -> [2, 1, 1, 1]
changed = 1
first [1, 0, 0, 0]: 0.1885562 -> 0.2052229
InvStdDev: [2, 1, 1, 1] -> [2, 1, 1, 1]
changed = 1
first [1, 0, 0, 0]: 0.9734881 -> 0.9792173
```

## 换一个输入位置

```python
probe("test_layer_normalization_4d_axis1", 0)
```

```text
X[flat 0]: 1.764052 -> 2.764052
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 60
first [0, 0, 0, 0]: -3.401187 -> -4.719182
Mean: [2, 1, 1, 1] -> [2, 1, 1, 1]
changed = 1
first [0, 0, 0, 0]: 0.07666729 -> 0.09333396
InvStdDev: [2, 1, 1, 1] -> [2, 1, 1, 1]
changed = 1
first [0, 0, 0, 0]: 0.9435337 -> 0.9144315
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_layer_normalization_4d_axis1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_layer_normalization_4d_axis1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX LayerNormalization：2 维 轴 1](/zh/blog/ai-onnx-layer-normalization-2d-axis1/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

每次都重新加载 `LayerNormalization` 的原始输入。改 `X` 的展平索引 60（`-0.6724604` 到 `0.3275396`），`Y` 有 59 项变化。改索引 0（`1.764052` 到 `2.764052`），变化的有 60 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_layer_normalization_4d_axis1` 中，若把索引 60 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
