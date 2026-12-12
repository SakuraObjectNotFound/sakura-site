---
title: "ONNX MatMulInteger：整数矩阵乘法的单点扰动"
description: "在 ONNX 10 号算子集中观察整数矩阵乘法。固定 test_matmulinteger 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-01-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

和浮点结果对照之前，先核对整数累加器与零点。

把输入 `A` 展平后，将索引 6 处的值从 `9` 改为 `10`。输出 `Y` 有 2 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `A` | `uint8` | `[4, 3]` | `11, 7, 3, 10` |
| `B` | `uint8` | `[3, 2]` | `1, 4, 2, 5` |
| `a_zero_point` | `uint8` | `[1]` | `12` |
| `b_zero_point` | `uint8` | `[1]` | `0` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_matmulinteger", 6)
```

## 输出结果

```text
A[flat 6]: 9 -> 10
Y: [4, 2] -> [4, 2]
changed = 2
first [2, 0]: -50 -> -49
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_matmulinteger](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_matmulinteger)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感
我会先在输出 `Y` 的 `[2, 0]` 设检查点。该位置从 `-50` 变到 `-49`，同一输出共有 2 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`Y` 有 6 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
