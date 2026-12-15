---
title: "ArrayFeatureExtractor in ONNX — ai onnx ml array feature extractor"
description: "We marked the input. No trace exceeds tolerance at the output. Hold the other inputs fixed in test_ai_onnx_ml_array_feature_extractor (opset 1) while flat index 6 of x goes from 6 to 7."
pubDate: 2026-08-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "给输入留个记号，输出端却找不到超出容差的痕迹。在 ONNX ArrayFeatureExtractor 的 test_ai_onnx_ml_array_feature_extractor 样例里，x 展平后下标 6 处的值从 6 改为 7，其余输入不动。"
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
