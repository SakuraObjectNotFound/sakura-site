---
title: "Gemm in ONNX — alpha"
description: "One number edited, 4 output differences to circle. Hold the other inputs fixed in test_gemm_alpha (opset 13) while flat index 7 of a goes from 0.891773 to 1.891773."
pubDate: 2026-11-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只动了一个数，输出却要画 4 个圈才能标完。在 ONNX Gemm 的 test_gemm_alpha 样例里，a 展平后下标 7 处的值从 0.891773 改为 1.891773，其余输入不动。"
---

A changed entry contributes along a row or column through the other matrix.

At flat index 7 in `a`, change `0.891773` to `1.891773`. 4 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[3, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `b` | `float32` | `[5, 4]` | `0.0871293, 0.0202184, 0.8326198, 0.7781568` |
| `c` | `float32` | `[1, 4]` | `0, 0, 0, 0` |

Explicit node attributes are `{"alpha": 0.5}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gemm_alpha", 7)
```

## What changed in the output

```text
a[flat 7]: 0.891773 -> 1.891773
y: [3, 4] -> [3, 4]
changed = 4
first [1, 0]: 1.170126 -> 1.560391
```

## Try a different input position

```python
probe("test_gemm_alpha", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
y: [3, 4] -> [3, 4]
changed = 4
first [0, 0]: 0.9916288 -> 1.035193
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gemm_alpha](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gemm_alpha)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Gemm in ONNX — all attributes](/blog/ai-onnx-gemm-all-attributes/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

I changed flat indices 7 and 0 of `a` in separate `Gemm` runs. Each run changed 4 entries in `y`. The first reported coordinates were `[1, 0]` and `[0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

Compare this run with [`test_gemm_beta`](/blog/ai-onnx-gemm-beta/). Start with `alpha` (`0.5` here, omitted there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_gemm_alpha`, can `first` tell you how much the two sets of 4 positions overlap? Which indices would you retain?
