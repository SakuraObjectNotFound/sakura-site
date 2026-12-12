---
title: "CastLike in ONNX — DOUBLE to FLOAT16"
description: "Trace CastLike on fixture test_castlike_DOUBLE_to_FLOAT16 at opset 23. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-11-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 23 号算子集中观察对齐目标类型。固定 test_castlike_DOUBLE_to_FLOAT16 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The second tensor supplies the destination type for the first tensor.

At flat index 6 in `input`, change `0.8209932` to `1.820993`. One value changes in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float64` | `[3, 4]` | `0.1589696, 0.1103751, 0.6563296, 0.138183` |
| `like` | `float16` | `[1]` | `0.1589355` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_castlike_DOUBLE_to_FLOAT16", 6)
```

## What changed in the output

```text
input[flat 6]: 0.8209932 -> 1.820993
output: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: 0.8208008 -> 1.821289
```

## Try a different input position

```python
probe("test_castlike_DOUBLE_to_FLOAT16", 0)
```

```text
input[flat 0]: 0.1589696 -> 1.15897
output: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: 0.1589355 -> 1.15918
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_castlike_DOUBLE_to_FLOAT16](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_castlike_DOUBLE_to_FLOAT16)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [CastLike in ONNX — FLOAT16 to DOUBLE](/blog/ai-onnx-castlike-float16-to-double/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Both `CastLike` runs report one change. Editing flat index 6 moves the output at `[1, 2]` from `0.8208008` to `1.821289`. Editing 0 changes `[0, 0]` from `0.1589355` to `1.15918`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_castlike_DOUBLE_to_FLOAT16` were swapped, what would a count-only test miss? How would you check both `[1, 2]` and `[0, 0]`?
