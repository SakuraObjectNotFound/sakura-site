---
title: "CastLike in ONNX — FLOAT to FLOAT16"
description: "A round of spot the difference with exactly one output value to circle. Hold the other inputs fixed in test_castlike_FLOAT_to_FLOAT16 (opset 23) while flat index 6 of input goes from 0.4375872 to 1.437587."
pubDate: 2026-12-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在输出里玩找不同，这局只需圈一处。在 ONNX CastLike 的 test_castlike_FLOAT_to_FLOAT16 样例里，input 展平后下标 6 处的值从 0.4375872 改为 1.437587，其余输入不动。"
---

The second tensor supplies the destination type for the first tensor.

At flat index 6 in `input`, change `0.4375872` to `1.437587`. One value changes in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[3, 4]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `like` | `float16` | `[1]` | `0.5488281` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_castlike_FLOAT_to_FLOAT16", 6)
```

## What changed in the output

```text
input[flat 6]: 0.4375872 -> 1.437587
output: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: 0.4375 -> 1.4375
```

## Try a different input position

```python
probe("test_castlike_FLOAT_to_FLOAT16", 0)
```

```text
input[flat 0]: 0.5488135 -> 1.548814
output: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: 0.5488281 -> 1.548828
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_castlike_FLOAT_to_FLOAT16](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_castlike_FLOAT_to_FLOAT16)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [CastLike in ONNX — DOUBLE to FLOAT16](/blog/ai-onnx-castlike-double-to-float16/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Both `CastLike` runs report one change. Editing flat index 6 moves the output at `[1, 2]` from `0.4375` to `1.4375`. Editing 0 changes `[0, 0]` from `0.5488281` to `1.548828`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_castlike_FLOAT_to_FLOAT16` were swapped, what would a count-only test miss? How would you check both `[1, 2]` and `[0, 0]`?
