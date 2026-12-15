---
title: "NegativeLogLikelihoodLoss in ONNX — NCd1 mean weight negative ii"
description: "In test_nllloss_NCd1_mean_weight_negative_ii (opset 22), flat index 45 of input goes from 0.6706378 to 1.670638. One edit, one changed output value. Do the indices match too?"
pubDate: 2026-06-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX NegativeLogLikelihoodLoss（opset 22，test_nllloss_NCd1_mean_weight_negative_ii）中，input 展平后下标 45 处的值从 0.6706378 改为 1.670638。改一个，动一个。可它们的下标也一样吗？"
---

Labels choose score entries. Weights and reduction determine how selected scores are combined.

At flat index 45 in `input`, change `0.6706378` to `1.670638`. One value changes in `loss`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[3, 5, 6]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `target` | `int64` | `[3, 6]` | `-1, 0, 3, 2` |
| `weight` | `float32` | `[5]` | `0.2884764, 0.4332881, 0.7561067, 0.3960983` |

Explicit node attributes are `{"ignore_index": -1, "reduction": "mean"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_nllloss_NCd1_mean_weight_negative_ii", 45)
```

## What changed in the output

```text
input[flat 45]: 0.6706378 -> 1.670638
loss: [] -> []
changed = 1
first []: -0.4426596 -> -0.5381241
```

## Try a different input position

```python
probe("test_nllloss_NCd1_mean_weight_negative_ii", 0)
```

```text
input[flat 0]: 0.5488135 -> 1.548814
loss: [] -> []
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_nllloss_NCd1_mean_weight_negative_ii](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nllloss_NCd1_mean_weight_negative_ii)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [NegativeLogLikelihoodLoss in ONNX — NCd1d2 with weight](/blog/ai-onnx-nllloss-ncd1d2-with-weight/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

Each run starts from the original `NegativeLogLikelihoodLoss` fixture. Perturbing `input` at flat index 45 (`0.6706378` to `1.670638`) changes one entry in `loss`, compared with 0 at index 0 (`0.5488135` to `1.548814`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_nllloss_NCd1_mean_weight_negative_ii`, use the same starting value at indices 45 and 0 and repeat both runs. Would the counts follow the values or the positions?
