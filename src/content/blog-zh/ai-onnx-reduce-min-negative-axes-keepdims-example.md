---
title: "ONNX ReduceMin：负轴 保留归约轴"
description: "在 ONNX 18 号算子集中观察沿轴取最小值。固定 test_reduce_min_negative_axes_keepdims_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-04-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

当前最小值发生变化或被其他项超越时，归约才会改变。

把输入 `data` 展平后，将索引 6 处的值从 `40` 改为 `41`。输出 `reduced` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[3, 2, 2]` | `5, 1, 20, 2` |
| `axes` | `int64` | `[1]` | `-2` |

模型显式指定的属性为 `{"keepdims": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_min_negative_axes_keepdims_example", 6)
```

## 输出结果

```text
data[flat 6]: 40 -> 41
reduced: [3, 1, 2] -> [3, 1, 2]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_reduce_min_negative_axes_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_min_negative_axes_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ReduceMin：bool 输入](/zh/blog/ai-onnx-reduce-min-bool-inputs/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感
输入 `data` 的改动在输出 `reduced` 上没有产生超过容差的差异。我会再换一个位置或跨过一个取值边界，检验这个现象能否重现。

## 思考
这次 `reduced` 的 6 个值都没有超出容差。怎样用一个新的输入，区分舍入误差和算子本身屏蔽了这次变化？
