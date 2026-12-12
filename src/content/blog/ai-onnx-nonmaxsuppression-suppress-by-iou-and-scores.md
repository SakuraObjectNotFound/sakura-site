---
title: "NonMaxSuppression in ONNX — suppress by IOU and scores"
description: "Trace NonMaxSuppression on fixture test_nonmaxsuppression_suppress_by_IOU_and_scores at opset 11. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-07-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 11 号算子集中观察去除重叠检测框。固定 test_nonmaxsuppression_suppress_by_IOU_and_scores 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Scores and overlaps jointly determine which candidate indices survive.

At flat index 12 in `boxes`, change `0` to `1`. The shape of `selected_indices` changes from `[2, 3]` to `[3, 3]`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `boxes` | `float32` | `[1, 6, 4]` | `0, 0, 1, 1` |
| `scores` | `float32` | `[1, 1, 6]` | `0.9, 0.75, 0.6, 0.95` |
| `max_output_boxes_per_class` | `int64` | `[1]` | `3` |
| `iou_threshold` | `float32` | `[1]` | `0.5` |
| `score_threshold` | `float32` | `[1]` | `0.4` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_nonmaxsuppression_suppress_by_IOU_and_scores", 12)
```

## What changed in the output

```text
boxes[flat 12]: 0 -> 1
selected_indices: [2, 3] -> [3, 3]
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_nonmaxsuppression_suppress_by_IOU_and_scores](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nonmaxsuppression_suppress_by_IOU_and_scores)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [NonMaxSuppression in ONNX — single box](/blog/ai-onnx-nonmaxsuppression-single-box/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

The shape of `selected_indices` moves from `[2, 3]` to `[3, 3]`. The caller must establish how coordinates correspond before comparing elements.

## A question to consider

The output grows from two rows to three. Hold the boxes and the IoU threshold fixed and vary only the score threshold. How would you identify what controls the third selection?
