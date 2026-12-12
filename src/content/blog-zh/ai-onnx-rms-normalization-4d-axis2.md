---
title: "ONNX RMSNormalization：4 维 轴 2"
description: "在 ONNX 23 号算子集中观察均方根归一化。固定 test_rms_normalization_4d_axis2 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-10-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

归一化轴上的元素共用均方根分母。

把输入 `X` 展平后，将索引 60 处的值从 `-0.6724604` 改为 `0.3275396`。输出 `Y` 有 20 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[2, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `W` | `float32` | `[4, 5]` | `0.7714059, 1.029439, -0.9087632, -0.4243176` |

模型显式指定的属性为 `{"axis": 2}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_rms_normalization_4d_axis2", 60)
```

## 输出结果

```text
X[flat 60]: -0.6724604 -> 0.3275396
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 20
first [1, 0, 0, 0]: -0.6359021 -> 0.3138261
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_rms_normalization_4d_axis2](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_rms_normalization_4d_axis2)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX RMSNormalization：4 维 轴 0](/zh/blog/ai-onnx-rms-normalization-4d-axis0/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感
我会先在输出 `Y` 的 `[1, 0, 0, 0]` 设检查点。该位置从 `-0.6359021` 变到 `0.3138261`，同一输出共有 20 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`Y` 有 100 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
