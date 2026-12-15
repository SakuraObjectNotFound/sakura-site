---
title: "Ceil in ONNX — a one-element change"
description: "One changed output value is enough for a little index detective work. In test_ceil_example (opset 13), flat index 1 of x goes from 1.2 to 2.2."
pubDate: 2026-03-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只揪出一个变化的位置，也值得顺着下标走一遍。ONNX Ceil（opset 13，test_ceil_example）中，x 展平后下标 1 处的值从 1.2 改为 2.2。"
---

Crossing an integer boundary can change the output by a whole unit.

At flat index 1 in `x`, change `1.2` to `2.2`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[2]` | `-1.5, 1.2` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_ceil_example", 1)
```

## What changed in the output

```text
x[flat 1]: 1.2 -> 2.2
y: [2] -> [2]
changed = 1
first [1]: 2 -> 3
```

## Try a different input position

```python
probe("test_ceil_example", 0)
```

```text
x[flat 0]: -1.5 -> -0.5
y: [2] -> [2]
changed = 1
first [0]: -1 -> -0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_ceil_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_ceil_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Both `Ceil` runs report one change. Editing flat index 1 moves the output at `[1]` from `2` to `3`. Editing 0 changes `[0]` from `-1` to `-0`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_ceil_example` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
