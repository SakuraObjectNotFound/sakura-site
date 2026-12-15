---
title: "Pow in ONNX — types int32 int32"
description: "Roll call at the output. Exactly one value raises its hand. Hold the other inputs fixed in test_pow_types_int32_int32 (opset 15) while flat index 1 of x goes from 2 to 3."
pubDate: 2026-01-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "满场输出，只有一处举手说数值变了。在 ONNX Pow 的 test_pow_types_int32_int32 样例里，x 展平后下标 1 处的值从 2 改为 3，其余输入不动。"
---

The sign and magnitude of the base matter when the exponent is fixed.

At flat index 1 in `x`, change `2` to `3`. One value changes in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int32` | `[3]` | `1, 2, 3` |
| `y` | `int32` | `[3]` | `4, 5, 6` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_pow_types_int32_int32", 1)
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
probe("test_pow_types_int32_int32", 0)
```

```text
x[flat 0]: 1 -> 2
z: [3] -> [3]
changed = 1
first [0]: 1 -> 16
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_pow_types_int32_int32](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_pow_types_int32_int32)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Pow in ONNX — a one-element change](/blog/ai-onnx-pow-example/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

Both `Pow` runs report one change. Editing flat index 1 moves the output at `[1]` from `32` to `243`. Editing 0 changes `[0]` from `1` to `16`. A count alone would miss a misplaced value.

Compare the inputs here (`int32 [3], int32 [3]`) with those in [`test_pow_example`](/blog/ai-onnx-pow-example/) (`float32 [3], float32 [3]`). Map the flat offsets back to coordinates before comparing the two edits.

## A question to consider

If the two results in `test_pow_types_int32_int32` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
