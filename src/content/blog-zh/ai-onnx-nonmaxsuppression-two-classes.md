---
title: "ONNX NonMaxSuppression：二 类别"
description: "在 ONNX 11 号算子集中观察去除重叠检测框。固定 test_nonmaxsuppression_two_classes 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-12-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

分数与重叠面积共同决定保留哪些候选下标。

把输入 `boxes` 展平后，将索引 12 处的值从 `0` 改为 `1`。输出 `selected_indices` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `boxes` | `float32` | `[1, 6, 4]` | `0, 0, 1, 1` |
| `scores` | `float32` | `[1, 2, 6]` | `0.9, 0.75, 0.6, 0.95` |
| `max_output_boxes_per_class` | `int64` | `[1]` | `2` |
| `iou_threshold` | `float32` | `[1]` | `0.5` |
| `score_threshold` | `float32` | `[1]` | `0` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_nonmaxsuppression_two_classes", 12)
```

## 输出结果

```text
boxes[flat 12]: 0 -> 1
selected_indices: [4, 3] -> [4, 3]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_nonmaxsuppression_two_classes](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nonmaxsuppression_two_classes)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX NonMaxSuppression：相同 边界框](/zh/blog/ai-onnx-nonmaxsuppression-identical-boxes/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感
输入 `boxes` 的改动在输出 `selected_indices` 上没有产生超过容差的差异。我会再换一个位置或跨过一个取值边界，检验这个现象能否重现。

## 思考
这次 `selected_indices` 的 12 个值都没有超出容差。怎样用一个新的输入，区分舍入误差和算子本身屏蔽了这次变化？
