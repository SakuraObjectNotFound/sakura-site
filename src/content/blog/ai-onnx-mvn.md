---
title: "MeanVarianceNormalization in ONNX — mvn"
description: "Trace MeanVarianceNormalization on fixture test_mvn at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-08-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察均值方差归一化。固定 test_mvn 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_mvn](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_mvn)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
I would put the first checkpoint on `Y` at `[0, 1, 0, 0]`. It moves from `-1.210676` to `-1.482835`, with 9 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
In `Y`, 18 of 27 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
