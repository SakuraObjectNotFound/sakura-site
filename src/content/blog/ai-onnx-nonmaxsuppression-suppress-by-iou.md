---
title: "NonMaxSuppression in ONNX — suppress by IOU"
description: "In test_nonmaxsuppression_suppress_by_IOU (opset 11), flat index 12 of boxes goes from 0 to 1. One edit in, exactly one changed value out. A coincidence?"
pubDate: 2026-09-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX NonMaxSuppression（opset 11，test_nonmaxsuppression_suppress_by_IOU）中，boxes 展平后下标 12 处的值从 0 改为 1。输入换了个数，输出也恰好只换了一个。巧合吗？"
---

Scores and overlaps jointly determine which candidate indices survive.

At flat index 12 in `boxes`, change `0` to `1`. One value changes in `selected_indices`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `boxes` | `float32` | `[1, 6, 4]` | `0, 0, 1, 1` |
| `scores` | `float32` | `[1, 1, 6]` | `0.9, 0.75, 0.6, 0.95` |
| `max_output_boxes_per_class` | `int64` | `[1]` | `3` |
| `iou_threshold` | `float32` | `[1]` | `0.5` |
| `score_threshold` | `float32` | `[1]` | `0` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_nonmaxsuppression_suppress_by_IOU", 12)
```

## What changed in the output

```text
boxes[flat 12]: 0 -> 1
selected_indices: [3, 3] -> [3, 3]
changed = 1
first [2, 2]: 5 -> 4
```

## Try a different input position

```python
probe("test_nonmaxsuppression_suppress_by_IOU", 0)
```

```text
boxes[flat 0]: 0 -> 1
selected_indices: [3, 3] -> [3, 3]
changed = 1
first [2, 2]: 5 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_nonmaxsuppression_suppress_by_IOU](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nonmaxsuppression_suppress_by_IOU)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [NonMaxSuppression in ONNX — suppress by IOU and scores](/blog/ai-onnx-nonmaxsuppression-suppress-by-iou-and-scores/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Edits at flat indices 12 and 0 both reach `[2, 2]` in `selected_indices`. Its original value of `5` becomes `4` and `1` in the separate runs. One output position can respond to more than one input.

Compare this run with [`test_nonmaxsuppression_center_point_box_format`](/blog/ai-onnx-nonmaxsuppression-center-point-box-format/). Start with `center_point_box` (omitted here, `1` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_nonmaxsuppression_suppress_by_IOU`, change both inputs together. Could you predict the change at `[2, 2]` by adding the two separate effects?
