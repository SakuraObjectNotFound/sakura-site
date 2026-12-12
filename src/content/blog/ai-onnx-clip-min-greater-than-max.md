---
title: "Clip in ONNX — min greater than max"
description: "Trace Clip on fixture test_clip_min_greater_than_max at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察数值裁剪。固定 test_clip_min_greater_than_max 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Values beyond the same bound can map to an identical output.

At flat index 1 in `x`, change `0` to `1`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-2, 0, 6` |
| `min` | `float32` | `[]` | `2` |
| `max` | `float32` | `[]` | `1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_clip_min_greater_than_max", 1)
```

## What changed in the output

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 0
```

## Try a different input position

```python
probe("test_clip_min_greater_than_max", 0)
```

```text
x[flat 0]: -2 -> -1
y: [3] -> [3]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_clip_min_greater_than_max](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_clip_min_greater_than_max)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Clip in ONNX — default inbounds](/blog/ai-onnx-clip-default-inbounds/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

In `Clip`, neither the first edit (`0` to `1`) nor the second (`-2` to `-1`) changed `y` beyond tolerance. That covers just two changes, at indices 1 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_clip_min_greater_than_max`. Which value would you change first to make at least one difference visible in `y`, and why?
