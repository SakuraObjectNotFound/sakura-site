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

Indices define the feature order seen by the next stage. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 6 in `x`, change `6` to `7`. All values in `z` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4]` | `0, 1, 2, 3` |
| `y` | `int64` | `[2]` | `0, 1` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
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
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_ai_onnx_ml_array_feature_extractor](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_ai_onnx_ml_array_feature_extractor)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
Changing `x` produced no difference above tolerance in `z`. I would move the probe or cross a value boundary before drawing a conclusion about sensitivity.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
