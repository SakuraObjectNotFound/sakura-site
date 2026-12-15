---
title: "Clip in ONNX — default max"
description: "One changed output value is enough for a little index detective work. Hold the other inputs fixed in test_clip_default_max (opset 13) while flat index 30 of x goes from -0.4031769 to 0.5968231."
pubDate: 2026-02-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只揪出一个变化的位置，也值得顺着下标走一遍。在 ONNX Clip 的 test_clip_default_max 样例里，x 展平后下标 30 处的值从 -0.4031769 改为 0.5968231，其余输入不动。"
---

Values beyond the same bound can map to an identical output.

At flat index 30 in `x`, change `-0.4031769` to `0.5968231`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `-0.6724604, -0.3595532, -0.8131463, -1.726283` |
| `max` | `float32` | `[]` | `0` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_clip_default_max", 30)
```

## What changed in the output

```text
x[flat 30]: -0.4031769 -> 0.5968231
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: -0.4031769 -> 0
```

## Try a different input position

```python
probe("test_clip_default_max", 0)
```

```text
x[flat 0]: -0.6724604 -> 0.3275396
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: -0.6724604 -> 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_clip_default_max](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_clip_default_max)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Both `Clip` runs report one change. Editing flat index 30 moves the output at `[1, 2, 0]` from `-0.4031769` to `0`. Editing 0 changes `[0, 0, 0]` from `-0.6724604` to `0`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_clip_default_max` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0]` and `[0, 0, 0]`?
