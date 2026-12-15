---
title: "NonMaxSuppression in ONNX — center point box format"
description: "Hold the other inputs fixed in test_nonmaxsuppression_center_point_box_format (opset 11) while flat index 12 of boxes goes from 0.5 to 1.5. A solo act at the output. Exactly one position changes."
pubDate: 2026-02-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX NonMaxSuppression 的 test_nonmaxsuppression_center_point_box_format 样例里，boxes 展平后下标 12 处的值从 0.5 改为 1.5，其余输入不动。输出端的独角戏，变动只落在一个位置。"
---

Scores and overlaps jointly determine which candidate indices survive.

At flat index 12 in `boxes`, change `0.5` to `1.5`. One value changes in `selected_indices`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `boxes` | `float32` | `[1, 6, 4]` | `0.5, 0.5, 1, 1` |
| `scores` | `float32` | `[1, 1, 6]` | `0.9, 0.75, 0.6, 0.95` |
| `max_output_boxes_per_class` | `int64` | `[1]` | `3` |
| `iou_threshold` | `float32` | `[1]` | `0.5` |
| `score_threshold` | `float32` | `[1]` | `0` |

Explicit node attributes are `{"center_point_box": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_nonmaxsuppression_center_point_box_format", 12)
```

## What changed in the output

```text
boxes[flat 12]: 0.5 -> 1.5
selected_indices: [3, 3] -> [3, 3]
changed = 1
first [2, 2]: 5 -> 4
```

## Try a different input position

```python
probe("test_nonmaxsuppression_center_point_box_format", 0)
```

```text
boxes[flat 0]: 0.5 -> 1.5
selected_indices: [3, 3] -> [3, 3]
changed = 1
first [2, 2]: 5 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_nonmaxsuppression_center_point_box_format](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nonmaxsuppression_center_point_box_format)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Edits at flat indices 12 and 0 both reach `[2, 2]` in `selected_indices`. Its original value of `5` becomes `4` and `1` in the separate runs. One output position can respond to more than one input.

Compare this run with [`test_nonmaxsuppression_suppress_by_IOU`](/blog/ai-onnx-nonmaxsuppression-suppress-by-iou/). Start with `center_point_box` (`1` here, omitted there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_nonmaxsuppression_center_point_box_format`, change both inputs together. Could you predict the change at `[2, 2]` by adding the two separate effects?
