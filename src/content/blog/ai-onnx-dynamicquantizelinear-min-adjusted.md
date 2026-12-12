---
title: "DynamicQuantizeLinear in ONNX — min adjusted"
description: "Trace DynamicQuantizeLinear on fixture test_dynamicquantizelinear_min_adjusted at opset 11. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-01-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 11 号算子集中观察动态量化。固定 test_dynamicquantizelinear_min_adjusted 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Changing a range endpoint can also change the reported scale and zero point.

At flat index 6 in `x`, change `1.5` to `2.5`. One value changes in `y`. All values in `y_scale` stay within tolerance. All values in `y_zero_point` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4]` | `1, 2.1, 1.3, 2.5` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_dynamicquantizelinear_min_adjusted", 6)
```

## What changed in the output

```text
x[flat 6]: 1.5 -> 2.5
y: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: 96 -> 159
y_scale: [] -> []
changed = 0
y_zero_point: [] -> []
changed = 0
```

## Try a different input position

```python
probe("test_dynamicquantizelinear_min_adjusted", 0)
```

```text
x[flat 0]: 1 -> 2
y: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: 64 -> 127
y_scale: [] -> []
changed = 0
y_zero_point: [] -> []
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_dynamicquantizelinear_min_adjusted](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_dynamicquantizelinear_min_adjusted)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

Both `DynamicQuantizeLinear` runs report one change. Editing flat index 6 moves the output at `[1, 2]` from `96` to `159`. Editing 0 changes `[0, 0]` from `64` to `127`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_dynamicquantizelinear_min_adjusted` were swapped, what would a count-only test miss? How would you check both `[1, 2]` and `[0, 0]`?
