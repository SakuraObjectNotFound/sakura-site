---
title: "ONNX BitwiseAnd：i32 2 维"
description: "在 ONNX 18 号算子集中观察按位与。固定 test_bitwise_and_i32_2d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-05-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

掩码里为零的位会抹掉结果同一位上的变化。

把输入 `x` 展平后，将索引 6 处的值从 `-848975157` 改为 `-848975156`。输出 `bitwiseand` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `int32` | `[3, 4]` | `-356387803, 2135392491, 946286476, 1857819720` |
| `y` | `int32` | `[3, 4]` | `-356387803, 2135392491, 946286476, 1857819720` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_bitwise_and_i32_2d", 6)
```

## 输出结果

```text
x[flat 6]: -848975157 -> -848975156
bitwiseand: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: -848975157 -> -848975160
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_bitwise_and_i32_2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_bitwise_and_i32_2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX BitwiseAnd：ui64 广播 3 维与 1 维广播](/zh/blog/ai-onnx-bitwise-and-ui64-bcast-3v1d/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感
我会先在输出 `bitwiseand` 的 `[1, 2]` 设检查点。该位置从 `-848975157` 变到 `-848975160`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`bitwiseand` 有 11 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
