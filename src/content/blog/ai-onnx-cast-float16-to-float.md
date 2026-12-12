---
title: "Cast in ONNX — FLOAT16 to FLOAT"
description: "Trace Cast on fixture test_cast_FLOAT16_to_FLOAT at opset 23. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 23 号算子集中观察类型转换。固定 test_cast_FLOAT16_to_FLOAT 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Inspect the destination type alongside the numbers. Rounding and representability matter.

At flat index 6 in `input`, change `0.2646484` to `1.264648`. One value changes in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float16` | `[3, 4]` | `0.1182861, 0.6401367, 0.1433105, 0.9448242` |

Explicit node attributes are `{"to": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_cast_FLOAT16_to_FLOAT", 6)
```

## What changed in the output

```text
input[flat 6]: 0.2646484 -> 1.264648
output: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: 0.2646484 -> 1.264648
```

## Try a different input position

```python
probe("test_cast_FLOAT16_to_FLOAT", 0)
```

```text
input[flat 0]: 0.1182861 -> 1.118164
output: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: 0.1182861 -> 1.118164
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_cast_FLOAT16_to_FLOAT](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_cast_FLOAT16_to_FLOAT)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Cast in ONNX — FLOAT to BFLOAT16](/blog/ai-onnx-cast-float-to-bfloat16/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

Both `Cast` runs report one change. Editing flat index 6 moves the output at `[1, 2]` from `0.2646484` to `1.264648`. Editing 0 changes `[0, 0]` from `0.1182861` to `1.118164`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_cast_FLOAT16_to_FLOAT` were swapped, what would a count-only test miss? How would you check both `[1, 2]` and `[0, 0]`?
