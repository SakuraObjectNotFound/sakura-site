---
title: "NonMaxSuppression in ONNX — single box"
description: "Yes, the edit went through. Every output difference is within tolerance. Hold the other inputs fixed in test_nonmaxsuppression_single_box (opset 11) while flat index 2 of boxes goes from 1 to 2."
pubDate: 2026-04-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "先别怀疑没按保存，差异确实全在容差以内。在 ONNX NonMaxSuppression 的 test_nonmaxsuppression_single_box 样例里，boxes 展平后下标 2 处的值从 1 改为 2，其余输入不动。"
---

Scores and overlaps jointly determine which candidate indices survive.

At flat index 2 in `boxes`, change `1` to `2`. All values in `selected_indices` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `boxes` | `float32` | `[1, 1, 4]` | `0, 0, 1, 1` |
| `scores` | `float32` | `[1, 1, 1]` | `0.9` |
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

probe("test_nonmaxsuppression_single_box", 2)
```

## What changed in the output

```text
boxes[flat 2]: 1 -> 2
selected_indices: [1, 3] -> [1, 3]
changed = 0
```

## Try a different input position

```python
probe("test_nonmaxsuppression_single_box", 0)
```

```text
boxes[flat 0]: 0 -> 1
selected_indices: [1, 3] -> [1, 3]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_nonmaxsuppression_single_box](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nonmaxsuppression_single_box)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [NonMaxSuppression in ONNX — center point box format](/blog/ai-onnx-nonmaxsuppression-center-point-box-format/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

In `NonMaxSuppression`, neither the first edit (`1` to `2`) nor the second (`0` to `1`) changed `selected_indices` beyond tolerance. That covers just two changes, at indices 2 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_nonmaxsuppression_single_box`. Which value would you change first to make at least one difference visible in `selected_indices`, and why?
