---
title: "HardSigmoid in ONNX — a one-element change, input shape [3, 4, 5]"
description: "One edit, one changed output value. Do the indices match too? In test_hardsigmoid (opset 22), flat index 30 of x goes from 0.1549474 to 1.154947."
pubDate: 2026-11-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "改一个，动一个。可它们的下标也一样吗？ONNX HardSigmoid（opset 22，test_hardsigmoid）中，x 展平后下标 30 处的值从 0.1549474 改为 1.154947。"
---

Past either clipping boundary the local output can stay fixed.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"alpha": 0.5, "beta": 0.6000000238418579}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_hardsigmoid", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0.6774737 -> 1
```

## Try a different input position

```python
probe("test_hardsigmoid", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_hardsigmoid](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_hardsigmoid)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [HardSigmoid in ONNX — a one-element change](/blog/ai-onnx-hardsigmoid-example/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Each run starts from the original `HardSigmoid` fixture. Perturbing `x` at flat index 30 (`0.1549474` to `1.154947`) changes one entry in `y`, compared with 0 at index 0 (`1.764052` to `2.764052`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_hardsigmoid`, use the same starting value at indices 30 and 0 and repeat both runs. Would the counts follow the values or the positions?
