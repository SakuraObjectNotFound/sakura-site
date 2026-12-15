---
title: "Pow in ONNX — a one-element change, input shape [3, 4, 5]"
description: "Overlay the two outputs. Only one spot lights up beyond tolerance. In test_pow (opset 15), flat index 30 of x goes from 30 to 31."
pubDate: 2026-02-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "把两份输出叠起来，容差之外只亮一个点。ONNX Pow（opset 15，test_pow）中，x 展平后下标 30 处的值从 30 改为 31。"
---

The sign and magnitude of the base matter when the exponent is fixed.

At flat index 30 in `x`, change `30` to `31`. One value changes in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `0, 1, 2, 3` |
| `y` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_pow", 30)
```

## What changed in the output

```text
x[flat 30]: 30 -> 31
z: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 1.693855 -> 1.702482
```

## Try a different input position

```python
probe("test_pow", 0)
```

```text
x[flat 0]: 0 -> 1
z: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_pow](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_pow)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Pow in ONNX — types float32 int32](/blog/ai-onnx-pow-types-float32-int32/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Both `Pow` runs report one change. Editing flat index 30 moves the output at `[1, 2, 0]` from `1.693855` to `1.702482`. Editing 0 changes `[0, 0, 0]` from `0` to `1`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_pow` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0]` and `[0, 0, 0]`?
