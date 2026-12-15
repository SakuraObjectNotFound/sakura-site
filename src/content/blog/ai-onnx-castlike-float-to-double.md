---
title: "CastLike in ONNX — FLOAT to DOUBLE"
description: "In test_castlike_FLOAT_to_DOUBLE (opset 23), flat index 6 of input goes from 0.7781568 to 1.778157. Overlay the two outputs. Only one spot lights up beyond tolerance."
pubDate: 2026-07-31
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX CastLike（opset 23，test_castlike_FLOAT_to_DOUBLE）中，input 展平后下标 6 处的值从 0.7781568 改为 1.778157。把两份输出叠起来，容差之外只亮一个点。"
---

The second tensor supplies the destination type for the first tensor.

At flat index 6 in `input`, change `0.7781568` to `1.778157`. One value changes in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[3, 4]` | `0.5680445, 0.9255967, 0.07103606, 0.0871293` |
| `like` | `float64` | `[1]` | `0.5680445` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_castlike_FLOAT_to_DOUBLE", 6)
```

## What changed in the output

```text
input[flat 6]: 0.7781568 -> 1.778157
output: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: 0.7781568 -> 1.778157
```

## Try a different input position

```python
probe("test_castlike_FLOAT_to_DOUBLE", 0)
```

```text
input[flat 0]: 0.5680445 -> 1.568045
output: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: 0.5680445 -> 1.568045
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_castlike_FLOAT_to_DOUBLE](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_castlike_FLOAT_to_DOUBLE)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [CastLike in ONNX — FLOAT16 to FLOAT](/blog/ai-onnx-castlike-float16-to-float/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Both `CastLike` runs report one change. Editing flat index 6 moves the output at `[1, 2]` from `0.7781568` to `1.778157`. Editing 0 changes `[0, 0]` from `0.5680445` to `1.568045`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_castlike_FLOAT_to_DOUBLE` were swapped, what would a count-only test miss? How would you check both `[1, 2]` and `[0, 0]`?
