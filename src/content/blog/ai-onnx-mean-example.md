---
title: "Mean in ONNX — a one-element change"
description: "One changed output value is enough for a little index detective work. Hold the other inputs fixed in test_mean_example (opset 13) while flat index 1 of data_0 goes from 0 to 1."
pubDate: 2026-12-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只揪出一个变化的位置，也值得顺着下标走一遍。在 ONNX Mean 的 test_mean_example 样例里，data_0 展平后下标 1 处的值从 0 改为 1，其余输入不动。"
---

The unchanged operands dilute the contribution of a single modified input.

At flat index 1 in `data_0`, change `0` to `1`. One value changes in `result`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data_0` | `float32` | `[3]` | `3, 0, 2` |
| `data_1` | `float32` | `[3]` | `1, 3, 4` |
| `data_2` | `float32` | `[3]` | `2, 6, 6` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_mean_example", 1)
```

## What changed in the output

```text
data_0[flat 1]: 0 -> 1
result: [3] -> [3]
changed = 1
first [1]: 3 -> 3.333333
```

## Try a different input position

```python
probe("test_mean_example", 0)
```

```text
data_0[flat 0]: 3 -> 4
result: [3] -> [3]
changed = 1
first [0]: 2 -> 2.333333
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_mean_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_mean_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Mean in ONNX — one input](/blog/ai-onnx-mean-one-input/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Both `Mean` runs report one change. Editing flat index 1 moves the output at `[1]` from `3` to `3.333333`. Editing 0 changes `[0]` from `2` to `2.333333`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_mean_example` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
