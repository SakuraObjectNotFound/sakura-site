---
title: "Range in ONNX — float type positive delta"
description: "Trace Range on fixture test_range_float_type_positive_delta at opset 11. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-07-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 11 号算子集中观察创建等步长序列。固定 test_range_float_type_positive_delta 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Changing an endpoint can affect both output length and contents.

At flat index 0 in `start`, change `1` to `2`. 2 values change in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `start` | `float32` | `[]` | `1` |
| `limit` | `float32` | `[]` | `5` |
| `delta` | `float32` | `[]` | `2` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_range_float_type_positive_delta", 0)
```

## What changed in the output

```text
start[flat 0]: 1 -> 2
output: [2] -> [2]
changed = 2
first [0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_range_float_type_positive_delta](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_range_float_type_positive_delta)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Range in ONNX — int32 type negative delta](/blog/ai-onnx-range-int32-type-negative-delta/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

I would put the first checkpoint on `output` at `[0]`. It moves from `1` to `2`, with 2 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider

In `test_range_float_type_positive_delta`, replace the single input value while preserving its type and shape. Which output would you examine first?
