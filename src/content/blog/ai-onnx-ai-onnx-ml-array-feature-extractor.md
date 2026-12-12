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

## Try a different input position

```python
probe("test_ai_onnx_ml_array_feature_extractor", 0)
```

```text
x[flat 0]: 0 -> 1
z: [3, 2] -> [3, 2]
changed = 1
first [0, 0]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_ai_onnx_ml_array_feature_extractor](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_ai_onnx_ml_array_feature_extractor)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Each run starts from the original `ArrayFeatureExtractor` fixture. Perturbing `x` at flat index 6 (`6` to `7`) changes 0 entries in `z`, compared with 1 at index 0 (`0` to `1`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_ai_onnx_ml_array_feature_extractor`, use the same starting value at indices 6 and 0 and repeat both runs. Would the counts follow the values or the positions?
