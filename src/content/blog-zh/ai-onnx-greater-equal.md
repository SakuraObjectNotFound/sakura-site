---
title: "ONNX GreaterOrEqual：均分"
description: "在 ONNX 16 号算子集中观察大于等于比较。固定 test_greater_equal 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-08-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

恰好等于门槛已经满足比较条件。

把输入 `x` 展平后，将索引 30 处的值从 `0.1549474` 改为 `1.154947`。输出 `greater_equal` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `y` | `float32` | `[3, 4, 5]` | `-0.6724604, -0.3595532, -0.8131463, -1.726283` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_greater_equal", 30)
```

## 输出结果

```text
x[flat 30]: 0.1549474 -> 1.154947
greater_equal: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_greater_equal](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_greater_equal)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX GreaterOrEqual：均分 广播](/zh/blog/ai-onnx-greater-equal-bcast/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感
输入 `x` 的改动在输出 `greater_equal` 上没有产生超过容差的差异。我会再换一个位置或跨过一个取值边界，检验这个现象能否重现。

## 思考
这次 `greater_equal` 的 60 个值都没有超出容差。怎样用一个新的输入，区分舍入误差和算子本身屏蔽了这次变化？
