---
title: "Gemm in ONNX — default no bias"
description: "A single edit gets 3 replies in changed output values. In test_gemm_default_no_bias (opset 13), flat index 10 of a goes from 0.791725 to 1.791725."
pubDate: 2026-12-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "一处小改动，在输出端收到了 3 份回信。ONNX Gemm（opset 13，test_gemm_default_no_bias）中，a 展平后下标 10 处的值从 0.791725 改为 1.791725。"
---

A changed entry contributes along a row or column through the other matrix.

At flat index 10 in `a`, change `0.791725` to `1.791725`. 3 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[2, 10]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `b` | `float32` | `[10, 3]` | `0.9786183, 0.7991586, 0.4614794, 0.7805292` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gemm_default_no_bias", 10)
```

## What changed in the output

```text
a[flat 10]: 0.791725 -> 1.791725
y: [2, 3] -> [2, 3]
changed = 3
first [1, 0]: 2.753052 -> 3.73167
```

## Try a different input position

```python
probe("test_gemm_default_no_bias", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
y: [2, 3] -> [2, 3]
changed = 3
first [0, 0]: 3.494512 -> 4.473131
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gemm_default_no_bias](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gemm_default_no_bias)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Gemm in ONNX — alpha](/blog/ai-onnx-gemm-alpha/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

I changed flat indices 10 and 0 of `a` in separate `Gemm` runs. Each run changed 3 entries in `y`. The first reported coordinates were `[1, 0]` and `[0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_gemm_default_no_bias`, can `first` tell you how much the two sets of 3 positions overlap? Which indices would you retain?
