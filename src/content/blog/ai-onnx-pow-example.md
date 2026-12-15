---
title: "Pow in ONNX — a one-element change"
description: "Hold the other inputs fixed in test_pow_example (opset 15) while flat index 1 of x goes from 2 to 3. A solo act at the output. Exactly one position changes."
pubDate: 2026-01-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Pow 的 test_pow_example 样例里，x 展平后下标 1 处的值从 2 改为 3，其余输入不动。输出端的独角戏，变动只落在一个位置。"
---

The sign and magnitude of the base matter when the exponent is fixed.

At flat index 1 in `x`, change `2` to `3`. One value changes in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3]` | `1, 2, 3` |
| `y` | `float32` | `[3]` | `4, 5, 6` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_pow_example", 1)
```

## What changed in the output

```text
x[flat 1]: 2 -> 3
z: [3] -> [3]
changed = 1
first [1]: 32 -> 243
```

## Try a different input position

```python
probe("test_pow_example", 0)
```

```text
x[flat 0]: 1 -> 2
z: [3] -> [3]
changed = 1
first [0]: 1 -> 16
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_pow_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_pow_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

Both `Pow` runs report one change. Editing flat index 1 moves the output at `[1]` from `32` to `243`. Editing 0 changes `[0]` from `1` to `16`. A count alone would miss a misplaced value.

Compare the inputs here (`float32 [3], float32 [3]`) with those in [`test_pow_types_float32_int32`](/blog/ai-onnx-pow-types-float32-int32/) (`float32 [3], int32 [3]`). Map the flat offsets back to coordinates before comparing the two edits.

## A question to consider

If the two results in `test_pow_example` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
