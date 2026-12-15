---
title: "Pow in ONNX — bcast array"
description: "Overlay the two outputs. Only one spot lights up beyond tolerance. In test_pow_bcast_array (opset 15), flat index 3 of x goes from 4 to 5."
pubDate: 2026-08-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "把两份输出叠起来，容差之外只亮一个点。ONNX Pow（opset 15，test_pow_bcast_array）中，x 展平后下标 3 处的值从 4 改为 5。"
---

The sign and magnitude of the base matter when the exponent is fixed.

At flat index 3 in `x`, change `4` to `5`. One value changes in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[2, 3]` | `1, 2, 3, 4` |
| `y` | `float32` | `[3]` | `1, 2, 3` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_pow_bcast_array", 3)
```

## What changed in the output

```text
x[flat 3]: 4 -> 5
z: [2, 3] -> [2, 3]
changed = 1
first [1, 0]: 4 -> 5
```

## Try a different input position

```python
probe("test_pow_bcast_array", 0)
```

```text
x[flat 0]: 1 -> 2
z: [2, 3] -> [2, 3]
changed = 1
first [0, 0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_pow_bcast_array](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_pow_bcast_array)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Pow in ONNX — a one-element change](/blog/ai-onnx-pow/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Both `Pow` runs report one change. Editing flat index 3 moves the output at `[1, 0]` from `4` to `5`. Editing 0 changes `[0, 0]` from `1` to `2`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_pow_bcast_array` were swapped, what would a count-only test miss? How would you check both `[1, 0]` and `[0, 0]`?
