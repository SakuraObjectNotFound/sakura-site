---
title: "BatchNormalization in ONNX — a one-element change"
description: "Trace BatchNormalization on fixture test_batchnorm_example at opset 15. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-04-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 15 号算子集中观察按通道归一化。固定 test_batchnorm_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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
