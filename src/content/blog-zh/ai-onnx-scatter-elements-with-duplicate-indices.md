---
title: "ONNX ScatterElements：含 重复项 索引"
description: "在 ONNX 18 号算子集中观察按轴写入元素。固定 test_scatter_elements_with_duplicate_indices 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-09-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

索引指向的位置可能覆盖底层张量中刚改过的值。

把输入 `data` 展平后，将索引 2 处的值从 `3` 改为 `4`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[1, 5]` | `1, 2, 3, 4` |
| `indices` | `int64` | `[1, 2]` | `1, 1` |
| `updates` | `float32` | `[1, 2]` | `1.1, 2.1` |

模型显式指定的属性为 `{"axis": 1, "reduction": "add"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_scatter_elements_with_duplicate_indices", 2)
```

## 输出结果

```text
data[flat 2]: 3 -> 4
y: [1, 5] -> [1, 5]
changed = 1
first [0, 2]: 3 -> 4
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_scatter_elements_with_duplicate_indices](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_scatter_elements_with_duplicate_indices)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ScatterElements：含 归约 最大值](/zh/blog/ai-onnx-scatter-elements-with-reduction-max/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感
我会先在输出 `y` 的 `[0, 2]` 设检查点。该位置从 `3` 变到 `4`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`y` 有 4 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
