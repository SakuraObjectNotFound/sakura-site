---
title: "ONNX And：3 维与 2 维广播"
description: "在 ONNX 7 号算子集中观察逻辑与。固定 test_and_bcast3v2d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-07-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

另一侧为假时会遮住这一侧的变化。

把输入 `x` 展平后，将索引 30 处的值从 `True` 改为 `False`。输出 `and` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `bool` | `[3, 4, 5]` | `False, False, True, False` |
| `y` | `bool` | `[4, 5]` | `False, False, True, True` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_and_bcast3v2d", 30)
```

## 输出结果

```text
x[flat 30]: True -> False
and: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: True -> False
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_and_bcast3v2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_and_bcast3v2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX And：4 维](/zh/blog/ai-onnx-and4d/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感
我会先在输出 `and` 的 `[1, 2, 0]` 设检查点。该位置从 `True` 变到 `False`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`and` 有 59 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
