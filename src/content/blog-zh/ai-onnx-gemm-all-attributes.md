---
title: "ONNX Gemm：全部 属性"
description: "在 ONNX 13 号算子集中观察矩阵乘积与偏置。固定 test_gemm_all_attributes 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-08-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

改动一个值可以经由另一个矩阵影响一行或一列。

把输入 `a` 展平后，将索引 6 处的值从 `0.4375872` 改为 `1.437587`。输出 `y` 有 5 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `a` | `float32` | `[4, 3]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `b` | `float32` | `[5, 4]` | `0.5680445, 0.9255967, 0.07103606, 0.0871293` |
| `c` | `float32` | `[1, 5]` | `0.4561503, 0.5684339, 0.0187898, 0.6176355` |

模型显式指定的属性为 `{"alpha": 0.25, "beta": 0.3499999940395355, "transA": 1, "transB": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gemm_all_attributes", 6)
```

## 输出结果

```text
a[flat 6]: 0.4375872 -> 1.437587
y: [3, 5] -> [3, 5]
changed = 5
first [0, 0]: 0.3797991 -> 0.3975582
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gemm_all_attributes](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gemm_all_attributes)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Gemm：转置 B](/zh/blog/ai-onnx-gemm-transposeb/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感
我会先在输出 `y` 的 `[0, 0]` 设检查点。该位置从 `0.3797991` 变到 `0.3975582`，同一输出共有 5 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`y` 有 10 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
