---
title: "Range in ONNX — int32 type negative delta"
description: "A single edit gets 2 replies in changed output values. Hold the other inputs fixed in test_range_int32_type_negative_delta (opset 11) while flat index 0 of start goes from 10 to 11."
pubDate: 2026-06-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "一处小改动，在输出端收到了 2 份回信。在 ONNX Range 的 test_range_int32_type_negative_delta 样例里，start 展平后下标 0 处的值从 10 改为 11，其余输入不动。"
---

Changing an endpoint can affect both output length and contents.

At flat index 0 in `start`, change `10` to `11`. 2 values change in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `start` | `int32` | `[]` | `10` |
| `limit` | `int32` | `[]` | `6` |
| `delta` | `int32` | `[]` | `-3` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_range_int32_type_negative_delta", 0)
```

## What changed in the output

```text
start[flat 0]: 10 -> 11
output: [2] -> [2]
changed = 2
first [0]: 10 -> 11
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_range_int32_type_negative_delta](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_range_int32_type_negative_delta)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

I would put the first checkpoint on `output` at `[0]`. It moves from `10` to `11`, with 2 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider

In `test_range_int32_type_negative_delta`, replace the single input value while preserving its type and shape. Which output would you examine first?
