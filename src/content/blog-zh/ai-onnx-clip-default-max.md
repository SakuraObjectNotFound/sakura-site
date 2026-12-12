---
title: "ONNX Clip：默认参数 最大值"
description: "在 ONNX 13 号算子集中观察数值裁剪。固定 test_clip_default_max 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-02-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

超过同一边界的多个值可以映射为相同输出。

把输入 `x` 展平后，将索引 30 处的值从 `-0.4031769` 改为 `0.5968231`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `-0.6724604, -0.3595532, -0.8131463, -1.726283` |
| `max` | `float32` | `[]` | `0` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_clip_default_max", 30)
```

## 输出结果

```text
x[flat 30]: -0.4031769 -> 0.5968231
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: -0.4031769 -> 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_clip_default_max](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_clip_default_max)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感
我会先在输出 `y` 的 `[1, 2, 0]` 设检查点。该位置从 `-0.4031769` 变到 `0`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`y` 有 59 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
