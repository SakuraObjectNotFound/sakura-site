---
title: "CastLike in ONNX — FLOAT16 to DOUBLE"
description: "One changed output value is enough for a little index detective work. Hold the other inputs fixed in test_castlike_FLOAT16_to_DOUBLE (opset 23) while flat index 6 of input goes from 0.6977539 to 1.697266."
pubDate: 2026-11-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "只揪出一个变化的位置，也值得顺着下标走一遍。在 ONNX CastLike 的 test_castlike_FLOAT16_to_DOUBLE 样例里，input 展平后下标 6 处的值从 0.6977539 改为 1.697266，其余输入不动。"
---

The second tensor supplies the destination type for the first tensor.

At flat index 6 in `input`, change `0.6977539` to `1.697266`. One value changes in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float16` | `[3, 4]` | `0.6123047, 0.6166992, 0.9438477, 0.6816406` |
| `like` | `float64` | `[1]` | `0.6123047` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_castlike_FLOAT16_to_DOUBLE", 6)
```

## What changed in the output

```text
input[flat 6]: 0.6977539 -> 1.697266
output: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: 0.6977539 -> 1.697266
```

## Try a different input position

```python
probe("test_castlike_FLOAT16_to_DOUBLE", 0)
```

```text
input[flat 0]: 0.6123047 -> 1.612305
output: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: 0.6123047 -> 1.612305
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_castlike_FLOAT16_to_DOUBLE](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_castlike_FLOAT16_to_DOUBLE)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [CastLike in ONNX — DOUBLE to FLOAT](/blog/ai-onnx-castlike-double-to-float/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Both `CastLike` runs report one change. Editing flat index 6 moves the output at `[1, 2]` from `0.6977539` to `1.697266`. Editing 0 changes `[0, 0]` from `0.6123047` to `1.612305`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_castlike_FLOAT16_to_DOUBLE` were swapped, what would a count-only test miss? How would you check both `[1, 2]` and `[0, 0]`?
