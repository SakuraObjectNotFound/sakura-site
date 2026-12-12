---
title: "Cast in ONNX — FLOAT to BFLOAT16"
description: "Trace Cast on fixture test_cast_FLOAT_to_BFLOAT16 at opset 23. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-09-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 23 号算子集中观察类型转换。固定 test_cast_FLOAT_to_BFLOAT16 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Inspect the destination type alongside the numbers. Rounding and representability matter.

At flat index 6 in `input`, change `0.2108719` to `1.210872`. One value changes in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[3, 4]` | `0.4789255, 0.4803367, 0.4996849, 0.8191054` |

Explicit node attributes are `{"to": 16}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_cast_FLOAT_to_BFLOAT16", 6)
```

## What changed in the output

```text
input[flat 6]: 0.2108719 -> 1.210872
output: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: 15959 -> 16282
```

## Try a different input position

```python
probe("test_cast_FLOAT_to_BFLOAT16", 0)
```

```text
input[flat 0]: 0.4789255 -> 1.478925
output: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: 16117 -> 16317
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_cast_FLOAT_to_BFLOAT16](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_cast_FLOAT_to_BFLOAT16)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Cast in ONNX — FLOAT to FLOAT16](/blog/ai-onnx-cast-float-to-float16/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Both `Cast` runs report one change. Editing flat index 6 moves the output at `[1, 2]` from `15959` to `16282`. Editing 0 changes `[0, 0]` from `16117` to `16317`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_cast_FLOAT_to_BFLOAT16` were swapped, what would a count-only test miss? How would you check both `[1, 2]` and `[0, 0]`?
