---
title: "DynamicQuantizeLinear in ONNX — a one-element change"
description: "Just one footprint at the output clears the tolerance. In test_dynamicquantizelinear (opset 11), flat index 3 of x goes from -2.5 to -1.5."
pubDate: 2026-06-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输出端只留下一枚超过容差的脚印。ONNX DynamicQuantizeLinear（opset 11，test_dynamicquantizelinear）中，x 展平后下标 3 处的值从 -2.5 改为 -1.5。"
---

Changing a range endpoint can also change the reported scale and zero point.

At flat index 3 in `x`, change `-2.5` to `-1.5`. One value changes in `y`. All values in `y_scale` stay within tolerance. All values in `y_zero_point` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[6]` | `0, 2, -3, -2.5` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_dynamicquantizelinear", 3)
```

## What changed in the output

```text
x[flat 3]: -2.5 -> -1.5
y: [6] -> [6]
changed = 1
first [3]: 26 -> 77
y_scale: [] -> []
changed = 0
y_zero_point: [] -> []
changed = 0
```

## Try a different input position

```python
probe("test_dynamicquantizelinear", 0)
```

```text
x[flat 0]: 0 -> 1
y: [6] -> [6]
changed = 1
first [0]: 153 -> 204
y_scale: [] -> []
changed = 0
y_zero_point: [] -> []
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_dynamicquantizelinear](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_dynamicquantizelinear)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [DynamicQuantizeLinear in ONNX — min adjusted](/blog/ai-onnx-dynamicquantizelinear-min-adjusted/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

Both `DynamicQuantizeLinear` runs report one change. Editing flat index 3 moves the output at `[3]` from `26` to `77`. Editing 0 changes `[0]` from `153` to `204`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_dynamicquantizelinear` were swapped, what would a count-only test miss? How would you check both `[3]` and `[0]`?
