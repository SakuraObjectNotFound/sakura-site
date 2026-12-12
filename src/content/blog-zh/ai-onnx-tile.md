---
title: "ONNX Tile：平铺复制的单点扰动"
description: "在 ONNX 13 号算子集中观察平铺复制。固定 test_tile 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-01-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

重复次数决定改动的元素被复制到几个输出位置。

把输入 `x` 展平后，将索引 60 处的值从 `0.1589696` 改为 `1.15897`。输出 `z` 有 336 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `y` | `int64` | `[4]` | `7, 6, 4, 2` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tile", 60)
```

## 输出结果

```text
x[flat 60]: 0.1589696 -> 1.15897
z: [14, 18, 16, 10] -> [14, 18, 16, 10]
changed = 336
first [1, 0, 0, 0]: 0.1589696 -> 1.15897
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_tile](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tile)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感
我会先在输出 `z` 的 `[1, 0, 0, 0]` 设检查点。该位置从 `0.1589696` 变到 `1.15897`，同一输出共有 336 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`z` 有 39984 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
