---
title: "Selu in ONNX — a one-element change, input shape [3, 4, 5]"
description: "In test_selu (opset 22), flat index 30 of x goes from 0.1549474 to 1.154947. One edit, one changed output value. Do the indices match too?"
pubDate: 2026-08-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX Selu（opset 22，test_selu）中，x 展平后下标 30 处的值从 0.1549474 改为 1.154947。改一个，动一个。可它们的下标也一样吗？"
---

Both the scaling factor and the negative branch affect small inputs.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"alpha": 2.0, "gamma": 3.0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_selu", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0.4648423 -> 3.464842
```

## Try a different input position

```python
probe("test_selu", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 5.292157 -> 8.292157
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_selu](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_selu)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Selu in ONNX — a one-element change](/blog/ai-onnx-selu-example/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Both `Selu` runs report one change. Editing flat index 30 moves the output at `[1, 2, 0]` from `0.4648423` to `3.464842`. Editing 0 changes `[0, 0, 0]` from `5.292157` to `8.292157`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_selu` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0]` and `[0, 0, 0]`?
