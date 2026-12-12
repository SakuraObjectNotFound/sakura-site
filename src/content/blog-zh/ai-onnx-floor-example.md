---
title: "ONNX Floor：向下取整的单点扰动 (Floor)"
description: "在 ONNX 13 号算子集中观察向下取整。固定 test_floor_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-05-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

负数能揭示向下取整与向零截断的差别。

把输入 `x` 展平后，将索引 1 处的值从 `1.2` 改为 `2.2`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-1.5, 1.2, 2` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_floor_example", 1)
```

## 输出结果

```text
x[flat 1]: 1.2 -> 2.2
y: [3] -> [3]
changed = 1
first [1]: 1 -> 2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_floor_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_floor_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Floor：向下取整的单点扰动](/zh/blog/ai-onnx-floor/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感
我会先在输出 `y` 的 `[1]` 设检查点。该位置从 `1` 变到 `2`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`y` 有 2 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
