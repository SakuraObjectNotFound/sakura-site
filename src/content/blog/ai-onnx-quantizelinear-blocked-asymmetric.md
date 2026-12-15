---
title: "QuantizeLinear in ONNX — blocked asymmetric"
description: "Hold the other inputs fixed in test_quantizelinear_blocked_asymmetric (opset 23) while flat index 6 of x goes from 4 to 5. We marked the input. No trace exceeds tolerance at the output."
pubDate: 2026-03-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX QuantizeLinear 的 test_quantizelinear_blocked_asymmetric 样例里，x 展平后下标 6 处的值从 4 改为 5，其余输入不动。给输入留个记号，输出端却找不到超出容差的痕迹。"
---

A scale and zero point map a continuous range to discrete code points.

At flat index 6 in `x`, change `4` to `5`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4]` | `6, 12, 50, 5` |
| `y_scale` | `float32` | `[3, 2]` | `1.5, 2.5, 3, 4.9` |
| `y_zero_point` | `uint8` | `[3, 2]` | `0, 1, 1, 0` |

Explicit node attributes are `{"axis": 1, "block_size": 2}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_quantizelinear_blocked_asymmetric", 6)
```

## What changed in the output

```text
x[flat 6]: 4 -> 5
y: [3, 4] -> [3, 4]
changed = 0
```

## Try a different input position

```python
probe("test_quantizelinear_blocked_asymmetric", 0)
```

```text
x[flat 0]: 6 -> 7
y: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: 4 -> 5
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_quantizelinear_blocked_asymmetric](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_quantizelinear_blocked_asymmetric)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Each run starts from the original `QuantizeLinear` fixture. Perturbing `x` at flat index 6 (`4` to `5`) changes 0 entries in `y`, compared with 1 at index 0 (`6` to `7`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_quantizelinear_blocked_symmetric`](/blog/ai-onnx-quantizelinear-blocked-symmetric/). Start with `output_dtype` (omitted here, `5` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_quantizelinear_blocked_asymmetric`, use the same starting value at indices 6 and 0 and repeat both runs. Would the counts follow the values or the positions?
