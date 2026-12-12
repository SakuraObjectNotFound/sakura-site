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

Scores and overlaps jointly determine which candidate indices survive. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 12 in `boxes`, change `0` to `1`. The shape of `selected_indices` changes from `[2, 3]` to `[3, 3]`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `boxes` | `float32` | `[1, 6, 4]` | `0, 0, 1, 1` |
| `scores` | `float32` | `[1, 1, 6]` | `0.9, 0.75, 0.6, 0.95` |
| `max_output_boxes_per_class` | `int64` | `[1]` | `3` |
| `iou_threshold` | `float32` | `[1]` | `0.5` |
| `score_threshold` | `float32` | `[1]` | `0.4` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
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
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_nonmaxsuppression_suppress_by_IOU_and_scores](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nonmaxsuppression_suppress_by_IOU_and_scores)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [NonMaxSuppression in ONNX — single box](/blog/ai-onnx-nonmaxsuppression-single-box/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections
The shape of `selected_indices` moves from `[2, 3]` to `[3, 3]`. The caller must establish how coordinates correspond before comparing elements.

## A question to consider
Move the same change to another valid position in `boxes` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
