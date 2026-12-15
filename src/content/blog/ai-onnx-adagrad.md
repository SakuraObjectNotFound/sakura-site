---
title: "Adagrad in ONNX — a one-element change"
description: "One changed output value is enough for a little index detective work. In test_adagrad (opset 1), flat index 0 of R goes from 0.1 to 1.1."
pubDate: 2026-07-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只揪出一个变化的位置，也值得顺着下标走一遍。ONNX Adagrad（opset 1，test_adagrad）中，R 展平后下标 0 处的值从 0.1 改为 1.1。"
---

The accumulator and the updated weight play different roles at the next optimization step.

At flat index 0 in `R`, change `0.1` to `1.1`. One value changes in `X_new`. All values in `H_new` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `R` | `float32` | `[]` | `0.1` |
| `T` | `int64` | `[]` | `0` |
| `X` | `float32` | `[1]` | `1` |
| `G` | `float32` | `[1]` | `-1` |
| `H` | `float32` | `[1]` | `2` |

Explicit node attributes are `{"decay_factor": 0.10000000149011612, "epsilon": 9.999999747378752e-06, "norm_coefficient": 0.0010000000474974513}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_adagrad", 0)
```

## What changed in the output

```text
R[flat 0]: 0.1 -> 1.1
X_new: [1] -> [1]
changed = 1
first [0]: 1.057696 -> 1.634658
H_new: [1] -> [1]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_adagrad](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_adagrad)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

I would put the first checkpoint on `X_new` at `[0]`. It moves from `1.057696` to `1.634658`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider

In `test_adagrad`, replace the single input value while preserving its type and shape. Which output would you examine first?
