---
title: "ONNX Expand：维度 changed"
description: "在 ONNX 13 号算子集中观察广播扩展。固定 test_expand_dim_changed 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-12-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个输入坐标可以映射到多个输出坐标。

把输入 `data` 展平后，将索引 1 处的值从 `2` 改为 `3`。输出 `expanded` 有 12 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[3, 1]` | `1, 2, 3` |
| `new_shape` | `int64` | `[3]` | `2, 1, 6` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_expand_dim_changed", 1)
```

## 输出结果

```text
data[flat 1]: 2 -> 3
expanded: [2, 3, 6] -> [2, 3, 6]
changed = 12
first [0, 1, 0]: 2 -> 3
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_expand_dim_changed](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_expand_dim_changed)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Expand：维度 保持不变](/zh/blog/ai-onnx-expand-dim-unchanged/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感
我会先在输出 `expanded` 的 `[0, 1, 0]` 设检查点。该位置从 `2` 变到 `3`，同一输出共有 12 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`expanded` 有 24 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
