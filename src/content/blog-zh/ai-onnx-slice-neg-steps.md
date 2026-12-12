---
title: "ONNX Slice：负值 步长"
description: "在 ONNX 13 号算子集中观察对轴切片。固定 test_slice_neg_steps 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-05-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

选区外元素的改动无法传到结果。

把输入 `x` 展平后，将索引 500 处的值从 `0.3827324` 改为 `1.382732`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[20, 10, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `starts` | `int64` | `[3]` | `20, 10, 4` |
| `ends` | `int64` | `[3]` | `0, 0, 1` |
| `axes` | `int64` | `[3]` | `0, 1, 2` |
| `steps` | `int64` | `[3]` | `-1, -3, -2` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_slice_neg_steps", 500)
```

## 输出结果

```text
x[flat 500]: 0.3827324 -> 1.382732
y: [19, 3, 2] -> [19, 3, 2]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_slice_neg_steps](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_slice_neg_steps)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Slice：负值](/zh/blog/ai-onnx-slice-neg/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感
输入 `x` 的改动在输出 `y` 上没有产生超过容差的差异。我会再换一个位置或跨过一个取值边界，检验这个现象能否重现。

## 思考
这次 `y` 的 114 个值都没有超出容差。怎样用一个新的输入，区分舍入误差和算子本身屏蔽了这次变化？
