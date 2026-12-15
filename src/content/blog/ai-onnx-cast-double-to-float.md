---
title: "Cast in ONNX — DOUBLE to FLOAT"
description: "Hold the other inputs fixed in test_cast_DOUBLE_to_FLOAT (opset 23) while flat index 6 of input goes from 0.2088768 to 1.208877. One changed output value is enough for a little index detective work."
pubDate: 2026-05-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Cast 的 test_cast_DOUBLE_to_FLOAT 样例里，input 展平后下标 6 处的值从 0.2088768 改为 1.208877，其余输入不动。只揪出一个变化的位置，也值得顺着下标走一遍。"
---

Inspect the destination type alongside the numbers. Rounding and representability matter.

At flat index 6 in `input`, change `0.2088768` to `1.208877`. One value changes in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float64` | `[3, 4]` | `0.3154284, 0.3637108, 0.5701968, 0.4386015` |

Explicit node attributes are `{"to": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_cast_DOUBLE_to_FLOAT", 6)
```

## What changed in the output

```text
input[flat 6]: 0.2088768 -> 1.208877
output: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: 0.2088768 -> 1.208877
```

## Try a different input position

```python
probe("test_cast_DOUBLE_to_FLOAT", 0)
```

```text
input[flat 0]: 0.3154284 -> 1.315428
output: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: 0.3154283 -> 1.315428
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_cast_DOUBLE_to_FLOAT](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_cast_DOUBLE_to_FLOAT)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Cast in ONNX — FLOAT16 to DOUBLE](/blog/ai-onnx-cast-float16-to-double/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Both `Cast` runs report one change. Editing flat index 6 moves the output at `[1, 2]` from `0.2088768` to `1.208877`. Editing 0 changes `[0, 0]` from `0.3154283` to `1.315428`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_cast_DOUBLE_to_FLOAT` were swapped, what would a count-only test miss? How would you check both `[1, 2]` and `[0, 0]`?
