---
title: "ONNX Round：最近整数舍入的单点扰动"
description: "在 ONNX 22 号算子集中观察最近整数舍入。固定 test_round 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-03-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

除了远离中点的输入，也要给恰好处于中点的数留一组测试。

把输入 `x` 展平后，将索引 7 处的值从 `2.5` 改为 `3.5`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[15]` | `0.1, 0.5, 0.9, 1.2` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_round", 7)
```

## 输出结果

```text
x[flat 7]: 2.5 -> 3.5
y: [15] -> [15]
changed = 1
first [7]: 2 -> 4
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_round](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_round)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感
我会先在输出 `y` 的 `[7]` 设检查点。该位置从 `2` 变到 `4`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`y` 有 14 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
