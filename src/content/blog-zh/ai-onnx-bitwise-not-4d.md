---
title: "ONNX BitwiseNot：4 维"
description: "在 ONNX 18 号算子集中观察按位取反。固定 test_bitwise_not_4d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-08-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

整数的位宽决定多少位参与取反。

把输入 `x` 展平后，将索引 180 处的值从 `220` 改为 `221`。输出 `bitwise_not` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `uint8` | `[3, 4, 5, 6]` | `37, 235, 140, 72` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_bitwise_not_4d", 180)
```

## 输出结果

```text
x[flat 180]: 220 -> 221
bitwise_not: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 1
first [1, 2, 0, 0]: 35 -> 34
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_bitwise_not_4d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_bitwise_not_4d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX BitwiseNot：2 维](/zh/blog/ai-onnx-bitwise-not-2d/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感
我会先在输出 `bitwise_not` 的 `[1, 2, 0, 0]` 设检查点。该位置从 `35` 变到 `34`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`bitwise_not` 有 359 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
