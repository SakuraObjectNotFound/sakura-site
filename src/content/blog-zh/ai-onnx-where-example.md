---
title: "ONNX Where：按条件选择分支的单点扰动"
description: "在 ONNX 16 号算子集中观察按条件选择分支。固定 test_where_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-10-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

条件在各个输出位置单独选择数据来源。

把输入 `condition` 展平后，将索引 2 处的值从 `True` 改为 `False`。输出 `z` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `condition` | `bool` | `[2, 2]` | `True, False, True, True` |
| `x` | `float32` | `[2, 2]` | `1, 2, 3, 4` |
| `y` | `float32` | `[2, 2]` | `9, 8, 7, 6` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_where_example", 2)
```

## 输出结果

```text
condition[flat 2]: True -> False
z: [2, 2] -> [2, 2]
changed = 1
first [1, 0]: 3 -> 7
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_where_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_where_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Where：长整型](/zh/blog/ai-onnx-where-long-example/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感
我会先在输出 `z` 的 `[1, 0]` 设检查点。该位置从 `3` 变到 `7`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`z` 有 3 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
