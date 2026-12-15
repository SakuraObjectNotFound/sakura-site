---
title: "ONNX NonMaxSuppression：中心 点 边界框 格式"
description: "在 ONNX NonMaxSuppression 的 test_nonmaxsuppression_center_point_box_format 样例里，boxes 展平后下标 12 处的值从 0.5 改为 1.5，其余输入不动。输出端的独角戏，变动只落在一个位置。"
pubDate: 2026-02-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

分数与重叠面积共同决定保留哪些候选下标。

把输入 `boxes` 展平后，将索引 12 处的值从 `0.5` 改为 `1.5`。输出 `selected_indices` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `boxes` | `float32` | `[1, 6, 4]` | `0.5, 0.5, 1, 1` |
| `scores` | `float32` | `[1, 1, 6]` | `0.9, 0.75, 0.6, 0.95` |
| `max_output_boxes_per_class` | `int64` | `[1]` | `3` |
| `iou_threshold` | `float32` | `[1]` | `0.5` |
| `score_threshold` | `float32` | `[1]` | `0` |

模型显式指定的属性为 `{"center_point_box": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_nonmaxsuppression_center_point_box_format", 12)
```

## 输出结果

```text
boxes[flat 12]: 0.5 -> 1.5
selected_indices: [3, 3] -> [3, 3]
changed = 1
first [2, 2]: 5 -> 4
```

## 换一个输入位置

```python
probe("test_nonmaxsuppression_center_point_box_format", 0)
```

```text
boxes[flat 0]: 0.5 -> 1.5
selected_indices: [3, 3] -> [3, 3]
changed = 1
first [2, 2]: 5 -> 1
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_nonmaxsuppression_center_point_box_format](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nonmaxsuppression_center_point_box_format)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

分别改动展平索引 12 和 0，两次变化都出现在 `selected_indices` 的 `[2, 2]`。这个位置从原来的 `5` 分别变成 `4` 和 `1`。一个输出位置可以对多处输入作出反应。

对照 [`test_nonmaxsuppression_suppress_by_IOU`](/zh/blog/ai-onnx-nonmaxsuppression-suppress-by-iou/) 时，我会先核对 `center_point_box`。本例中这一项为 `1`，对照例省略了这一项。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_nonmaxsuppression_center_point_box_format` 里同时改动这两个位置，`[2, 2]` 的变化量能从两次单独实验相加得到吗？
