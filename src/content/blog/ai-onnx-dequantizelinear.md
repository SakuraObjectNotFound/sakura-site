---
title: "DequantizeLinear in ONNX — a one-element change"
description: "Just one footprint at the output clears the tolerance. Hold the other inputs fixed in test_dequantizelinear (opset 23) while flat index 2 of x goes from 128 to 129."
pubDate: 2026-12-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输出端只留下一枚超过容差的脚印。在 ONNX DequantizeLinear 的 test_dequantizelinear 样例里，x 展平后下标 2 处的值从 128 改为 129，其余输入不动。"
---

For a fixed scale, adjacent input codes typically differ by one scale step in the output.

At flat index 2 in `x`, change `128` to `129`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `uint8` | `[4]` | `0, 3, 128, 255` |
| `x_scale` | `float32` | `[]` | `2` |
| `x_zero_point` | `uint8` | `[]` | `128` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_dequantizelinear", 2)
```

## What changed in the output

```text
x[flat 2]: 128 -> 129
y: [4] -> [4]
changed = 1
first [2]: 0 -> 2
```

## Try a different input position

```python
probe("test_dequantizelinear", 0)
```

```text
x[flat 0]: 0 -> 1
y: [4] -> [4]
changed = 1
first [0]: -256 -> -254
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_dequantizelinear](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_dequantizelinear)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [DequantizeLinear in ONNX — blocked](/blog/ai-onnx-dequantizelinear-blocked/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Both `DequantizeLinear` runs report one change. Editing flat index 2 moves the output at `[2]` from `0` to `2`. Editing 0 changes `[0]` from `-256` to `-254`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_dequantizelinear` were swapped, what would a count-only test miss? How would you check both `[2]` and `[0]`?
