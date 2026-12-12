---
title: "Shape in ONNX — clip start"
description: "Trace Shape on fixture test_shape_clip_start at opset 23. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-09-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 23 号算子集中观察读取形状。固定 test_shape_clip_start 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Changing a payload value alone usually leaves the reported dimensions intact.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"start": -10}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_shape_clip_start", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3] -> [3]
changed = 0
```

## Try a different input position

```python
probe("test_shape_clip_start", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3] -> [3]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_shape_clip_start](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_shape_clip_start)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Shape in ONNX — start 1](/blog/ai-onnx-shape-start-1/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

In `Shape`, neither the first edit (`0.1549474` to `1.154947`) nor the second (`1.764052` to `2.764052`) changed `y` beyond tolerance. That covers just two changes, at indices 30 and 0. I would keep those input pairs alongside a positive control that does affect the output.

Compare this run with [`test_shape_end_1`](/blog/ai-onnx-shape-end-1/). Start with `end` (omitted here, `1` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

Look at the inputs for `test_shape_clip_start`. Which value would you change first to make at least one difference visible in `y`, and why?
