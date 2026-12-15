---
title: "MeanVarianceNormalization in ONNX — mvn"
description: "One input stands up. 9 output positions follow. In test_mvn (opset 13), flat index 13 of X goes from 0.01665257 to 1.016653."
pubDate: 2026-08-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入只动一格，输出却有 9 处跟着起身。ONNX MeanVarianceNormalization（opset 13，test_mvn）中，X 展平后下标 13 处的值从 0.01665257 改为 1.016653。"
---

The selected axes determine which elements contribute to the mean and variance.

At flat index 13 in `X`, change `0.01665257` to `1.016653`. 9 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[3, 3, 3, 1]` | `0.8439683, 0.5665144, 0.05836735, 0.02916367` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_mvn", 13)
```

## What changed in the output

```text
X[flat 13]: 0.01665257 -> 1.016653
Y: [3, 3, 3, 1] -> [3, 3, 3, 1]
changed = 9
first [0, 1, 0, 0]: -1.210676 -> -1.482835
```

## Try a different input position

```python
probe("test_mvn", 0)
```

```text
X[flat 0]: 0.8439683 -> 1.843968
Y: [3, 3, 3, 1] -> [3, 3, 3, 1]
changed = 9
first [0, 0, 0, 0]: 1.354642 -> 2.493299
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_mvn](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_mvn)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

I changed flat indices 13 and 0 of `X` in separate `MeanVarianceNormalization` runs. Each run changed 9 entries in `Y`. The first reported coordinates were `[0, 1, 0, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_mvn`, can `first` tell you how much the two sets of 9 positions overlap? Which indices would you retain?
