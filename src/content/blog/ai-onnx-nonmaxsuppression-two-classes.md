---
title: "NonMaxSuppression in ONNX — two classes"
description: "We have a witness to the edit, but no output difference beyond tolerance. Hold the other inputs fixed in test_nonmaxsuppression_two_classes (opset 11) while flat index 12 of boxes goes from 0 to 1."
pubDate: 2026-12-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "改动有凭有据，输出却没露出超过容差的破绽。在 ONNX NonMaxSuppression 的 test_nonmaxsuppression_two_classes 样例里，boxes 展平后下标 12 处的值从 0 改为 1，其余输入不动。"
---

Scores and overlaps jointly determine which candidate indices survive.

At flat index 12 in `boxes`, change `0` to `1`. All values in `selected_indices` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `boxes` | `float32` | `[1, 6, 4]` | `0, 0, 1, 1` |
| `scores` | `float32` | `[1, 2, 6]` | `0.9, 0.75, 0.6, 0.95` |
| `max_output_boxes_per_class` | `int64` | `[1]` | `2` |
| `iou_threshold` | `float32` | `[1]` | `0.5` |
| `score_threshold` | `float32` | `[1]` | `0` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_nonmaxsuppression_two_classes", 12)
```

## What changed in the output

```text
boxes[flat 12]: 0 -> 1
selected_indices: [4, 3] -> [4, 3]
changed = 0
```

## Try a different input position

```python
probe("test_nonmaxsuppression_two_classes", 0)
```

```text
boxes[flat 0]: 0 -> 1
selected_indices: [4, 3] -> [4, 3]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_nonmaxsuppression_two_classes](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nonmaxsuppression_two_classes)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [NonMaxSuppression in ONNX — identical boxes](/blog/ai-onnx-nonmaxsuppression-identical-boxes/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

In `NonMaxSuppression`, neither the first edit (`0` to `1`) nor the second (`0` to `1`) changed `selected_indices` beyond tolerance. That covers just two changes, at indices 12 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_nonmaxsuppression_two_classes`. Which value would you change first to make at least one difference visible in `selected_indices`, and why?
