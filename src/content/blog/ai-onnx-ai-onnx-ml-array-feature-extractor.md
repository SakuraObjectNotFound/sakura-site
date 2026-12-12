---
title: "ArrayFeatureExtractor in ONNX — ai onnx ml array feature extractor"
description: "Trace ArrayFeatureExtractor on fixture test_ai_onnx_ml_array_feature_extractor at opset 1. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-08-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 1 号算子集中观察提取特征列。固定 test_ai_onnx_ml_array_feature_extractor 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Indices define the feature order seen by the next stage.

At flat index 6 in `x`, change `6` to `7`. All values in `z` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4]` | `0, 1, 2, 3` |
| `y` | `int64` | `[2]` | `0, 1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_ai_onnx_ml_array_feature_extractor", 6)
```

## What changed in the output

```text
x[flat 6]: 6 -> 7
z: [3, 2] -> [3, 2]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_ai_onnx_ml_array_feature_extractor](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_ai_onnx_ml_array_feature_extractor)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
Changing `x` produced no difference above tolerance in `z`. I would move the probe or cross a value boundary before drawing a conclusion about sensitivity.

## A question to consider
None of the 6 values in `z` crossed the tolerance. Which input could distinguish a rounding effect from a change masked by the operator?
