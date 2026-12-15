---
title: "SoftmaxCrossEntropyLoss in ONNX — mean weight"
description: "One edit in, exactly one changed value out. A coincidence? Hold the other inputs fixed in test_sce_mean_weight (opset 13) while flat index 7 of x goes from 0.891773 to 1.891773."
pubDate: 2026-03-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入换了个数，输出也恰好只换了一个。巧合吗？在 ONNX SoftmaxCrossEntropyLoss 的 test_sce_mean_weight 样例里，x 展平后下标 7 处的值从 0.891773 改为 1.891773，其余输入不动。"
---

A changed class logit can affect the loss even when its class is not the target.

At flat index 7 in `x`, change `0.891773` to `1.891773`. One value changes in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `y` | `int64` | `[3]` | `1, 4, 3` |
| `w` | `float32` | `[5]` | `0.9, 0.7, 0.8, 0.9` |

Explicit node attributes are `{"reduction": "mean"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_sce_mean_weight", 7)
```

## What changed in the output

```text
x[flat 7]: 0.891773 -> 1.891773
z: [] -> []
changed = 1
first []: 1.569033 -> 1.695221
```

## Try a different input position

```python
probe("test_sce_mean_weight", 0)
```

```text
x[flat 0]: 0.5488135 -> 1.548814
z: [] -> []
changed = 1
first []: 1.569033 -> 1.650131
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_sce_mean_weight](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sce_mean_weight)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Edits at flat indices 7 and 0 both reach `[]` in `z`. Its original value of `1.569033` becomes `1.695221` and `1.650131` in the separate runs. One output position can respond to more than one input.

## A question to consider

In `test_sce_mean_weight`, change both inputs together. Could you predict the change at `[]` by adding the two separate effects?
