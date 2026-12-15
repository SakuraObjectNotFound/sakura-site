---
title: "QuantizeLinear in ONNX — blocked symmetric"
description: "In test_quantizelinear_blocked_symmetric (opset 23), flat index 6 of x goes from 4 to 5. The detective comes back empty-handed. Every difference is within tolerance."
pubDate: 2026-07-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX QuantizeLinear（opset 23，test_quantizelinear_blocked_symmetric）中，x 展平后下标 6 处的值从 4 改为 5。数值侦探这次空手而归，逐项检查也没有差异越过容差。"
---

A scale and zero point map a continuous range to discrete code points.

At flat index 6 in `x`, change `4` to `5`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4]` | `6, -8, -10, 5` |
| `y_scale` | `float32` | `[3, 2]` | `1.5, 2.5, 3, 4.9` |

Explicit node attributes are `{"axis": 1, "block_size": 2, "output_dtype": 5}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_quantizelinear_blocked_symmetric", 6)
```

## What changed in the output

```text
x[flat 6]: 4 -> 5
y: [3, 4] -> [3, 4]
changed = 0
```

## Try a different input position

```python
probe("test_quantizelinear_blocked_symmetric", 0)
```

```text
x[flat 0]: 6 -> 7
y: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: 4 -> 5
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_quantizelinear_blocked_symmetric](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_quantizelinear_blocked_symmetric)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [QuantizeLinear in ONNX — e4m3fn](/blog/ai-onnx-quantizelinear-e4m3fn/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Each run starts from the original `QuantizeLinear` fixture. Perturbing `x` at flat index 6 (`4` to `5`) changes 0 entries in `y`, compared with 1 at index 0 (`6` to `7`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_quantizelinear_blocked_asymmetric`](/blog/ai-onnx-quantizelinear-blocked-asymmetric/). Start with `output_dtype` (`5` here, omitted there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_quantizelinear_blocked_symmetric`, use the same starting value at indices 6 and 0 and repeat both runs. Would the counts follow the values or the positions?
