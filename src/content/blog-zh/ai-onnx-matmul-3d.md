---
title: "ONNX MatMul：3 维"
description: "在 ONNX 13 号算子集中观察矩阵乘法。固定 test_matmul_3d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-08-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

输入一行上的变化能够传到多个输出列。

把输入 `a` 展平后，将索引 12 处的值从 `1.230291` 改为 `2.230291`。输出 `c` 有 3 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4]` | `2.269755, -1.454366, 0.04575852, -0.1871839` |
| `b` | `float32` | `[2, 4, 3]` | `-1.613898, -0.2127403, -0.8954666, 0.3869025` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_matmul_3d", 12)
```

## 输出结果

```text
a[flat 12]: 1.230291 -> 2.230291
c: [2, 3, 3] -> [2, 3, 3]
changed = 3
first [1, 0, 0]: -2.287253 -> -2.959713
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_matmul_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_matmul_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX MatMul：4 维](/zh/blog/ai-onnx-matmul-4d/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感
我会先在输出 `c` 的 `[1, 0, 0]` 设检查点。该位置从 `-2.287253` 变到 `-2.959713`，同一输出共有 3 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`c` 有 15 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
