---
title: "Det in ONNX — 2d"
description: "One changed output value is enough for a little index detective work. Hold the other inputs fixed in test_det_2d (opset 22) while flat index 2 of x goes from 2 to 3."
pubDate: 2026-01-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只揪出一个变化的位置，也值得顺着下标走一遍。在 ONNX Det 的 test_det_2d 样例里，x 展平后下标 2 处的值从 2 改为 3，其余输入不动。"
---

A one-entry change depends on the rest of the matrix through its cofactor.

At flat index 2 in `x`, change `2` to `3`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[2, 2]` | `0, 1, 2, 3` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_det_2d", 2)
```

## What changed in the output

```text
x[flat 2]: 2 -> 3
y: [] -> []
changed = 1
first []: -2 -> -3
```

## Try a different input position

```python
probe("test_det_2d", 0)
```

```text
x[flat 0]: 0 -> 1
y: [] -> []
changed = 1
first []: -2 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_det_2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_det_2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

Edits at flat indices 2 and 0 both reach `[]` in `y`. Its original value of `-2` becomes `-3` and `1` in the separate runs. One output position can respond to more than one input.

## A question to consider

In `test_det_2d`, change both inputs together. Could you predict the change at `[]` by adding the two separate effects?
