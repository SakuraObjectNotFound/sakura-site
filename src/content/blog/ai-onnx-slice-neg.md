---
title: "Slice in ONNX — neg"
description: "One edit, one changed output value. Do the indices match too? Hold the other inputs fixed in test_slice_neg (opset 13) while flat index 500 of x goes from 0.3827324 to 1.382732."
pubDate: 2026-01-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "改一个，动一个。可它们的下标也一样吗？在 ONNX Slice 的 test_slice_neg 样例里，x 展平后下标 500 处的值从 0.3827324 改为 1.382732，其余输入不动。"
---

A changed element outside the selected slice cannot reach the result.

At flat index 500 in `x`, change `0.3827324` to `1.382732`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[20, 10, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `starts` | `int64` | `[1]` | `0` |
| `ends` | `int64` | `[1]` | `-1` |
| `axes` | `int64` | `[1]` | `1` |
| `steps` | `int64` | `[1]` | `1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_slice_neg", 500)
```

## What changed in the output

```text
x[flat 500]: 0.3827324 -> 1.382732
y: [20, 9, 5] -> [20, 9, 5]
changed = 1
first [10, 0, 0]: 0.3827324 -> 1.382732
```

## Try a different input position

```python
probe("test_slice_neg", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [20, 9, 5] -> [20, 9, 5]
changed = 1
first [0, 0, 0]: 1.764052 -> 2.764052
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_slice_neg](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_slice_neg)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

Both `Slice` runs report one change. Editing flat index 500 moves the output at `[10, 0, 0]` from `0.3827324` to `1.382732`. Editing 0 changes `[0, 0, 0]` from `1.764052` to `2.764052`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_slice_neg` were swapped, what would a count-only test miss? How would you check both `[10, 0, 0]` and `[0, 0, 0]`?
