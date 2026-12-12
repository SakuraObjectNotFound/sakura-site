---
title: "Mean in ONNX — a one-element change"
description: "Trace Mean on fixture test_mean_example at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-12-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察多张量逐点均值。固定 test_mean_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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
