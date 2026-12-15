---
title: "NonMaxSuppression in ONNX — identical boxes"
description: "Check the seating plan before comparing the guests. In test_nonmaxsuppression_identical_boxes, flat index 20 of boxes goes from 0 to 1 and the shape of selected_indices goes from [1, 3] to [2, 3]."
pubDate: 2026-12-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "先别急着逐项找不同，连形状都变了。ONNX NonMaxSuppression 的 test_nonmaxsuppression_identical_boxes 里，boxes 展平后下标 20 处的值从 0 改为 1，输出 selected_indices 的形状从 [1, 3] 变成 [2, 3]。"
---

Scores and overlaps jointly determine which candidate indices survive.

At flat index 20 in `boxes`, change `0` to `1`. The shape of `selected_indices` changes from `[1, 3]` to `[2, 3]`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `boxes` | `float32` | `[1, 10, 4]` | `0, 0, 1, 1` |
| `scores` | `float32` | `[1, 1, 10]` | `0.9, 0.9, 0.9, 0.9` |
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

probe("test_nonmaxsuppression_identical_boxes", 20)
```

## What changed in the output

```text
boxes[flat 20]: 0 -> 1
selected_indices: [1, 3] -> [2, 3]
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_nonmaxsuppression_identical_boxes](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nonmaxsuppression_identical_boxes)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [NonMaxSuppression in ONNX — suppress by IOU](/blog/ai-onnx-nonmaxsuppression-suppress-by-iou/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

The shape of `selected_indices` moves from `[1, 3]` to `[2, 3]`. The caller must establish how coordinates correspond before comparing elements.

## A question to consider

Changing one coordinate from 0 to 1 increases the row count from one to two. How would you use the box indices to identify the extra box that survived?
