---
title: "ONNX ScatterElements：不含 轴"
description: "在 ONNX 18 号算子集中观察按轴写入元素。固定 test_scatter_elements_without_axis 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-04-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

索引指向的位置可能覆盖底层张量中刚改过的值。

把输入 `data` 展平后，将索引 4 处的值从 `0` 改为 `1`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[3, 3]` | `0, 0, 0, 0` |
| `indices` | `int64` | `[2, 3]` | `1, 0, 2, 0` |
| `updates` | `float32` | `[2, 3]` | `1, 1.1, 1.2, 2` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_scatter_elements_without_axis", 4)
```

## 输出结果

```text
data[flat 4]: 0 -> 1
y: [3, 3] -> [3, 3]
changed = 1
first [1, 1]: 0 -> 1
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_scatter_elements_without_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_scatter_elements_without_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ScatterElements：含 轴](/zh/blog/ai-onnx-scatter-elements-with-axis/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感
我会先在输出 `y` 的 `[1, 1]` 设检查点。该位置从 `0` 变到 `1`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`y` 有 8 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
