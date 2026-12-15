---
title: "BatchNormalization in ONNX — a one-element change"
description: "Overlay the two outputs. Only one spot lights up beyond tolerance. In test_batchnorm_example (opset 15), flat index 60 of x goes from -0.6724604 to 0.3275396."
pubDate: 2026-04-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "把两份输出叠起来，容差之外只亮一个点。ONNX BatchNormalization（opset 15，test_batchnorm_example）中，x 展平后下标 60 处的值从 -0.6724604 改为 0.3275396。"
---

The channel statistics, scale and bias each affect the observed output.

At flat index 60 in `x`, change `-0.6724604` to `0.3275396`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[2, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `s` | `float32` | `[3]` | `0.3764255, -1.099401, 0.2982382` |
| `bias` | `float32` | `[3]` | `1.326386, -0.6945679, -0.1496345` |
| `mean` | `float32` | `[3]` | `-0.4351535, 1.849264, 0.6722947` |
| `var` | `float32` | `[3]` | `0.9755215, 0.8558034, 0.01171408` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_batchnorm_example", 60)
```

## What changed in the output

```text
x[flat 60]: -0.6724604 -> 0.3275396
y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 1
first [1, 0, 0, 0]: 1.235944 -> 1.617061
```

## Try a different input position

```python
probe("test_batchnorm_example", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 1
first [0, 0, 0, 0]: 2.164541 -> 2.545658
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_batchnorm_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_batchnorm_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [BatchNormalization in ONNX — epsilon training mode](/blog/ai-onnx-batchnorm-epsilon-training-mode/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Both `BatchNormalization` runs report one change. Editing flat index 60 moves the output at `[1, 0, 0, 0]` from `1.235944` to `1.617061`. Editing 0 changes `[0, 0, 0, 0]` from `2.164541` to `2.545658`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_batchnorm_example` were swapped, what would a count-only test miss? How would you check both `[1, 0, 0, 0]` and `[0, 0, 0, 0]`?
