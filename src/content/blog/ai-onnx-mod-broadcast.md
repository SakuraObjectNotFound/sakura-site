---
title: "Mod in ONNX — broadcast"
description: "A solo act at the output. Exactly one position changes. In test_mod_broadcast (opset 13), flat index 15 of x goes from 15 to 16."
pubDate: 2026-11-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输出端的独角戏，变动只落在一个位置。ONNX Mod（opset 13，test_mod_broadcast）中，x 展平后下标 15 处的值从 15 改为 16。"
---

Sign and the chosen remainder convention matter around zero.

At flat index 15 in `x`, change `15` to `16`. One value changes in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int32` | `[3, 2, 5]` | `0, 1, 2, 3` |
| `y` | `int32` | `[1]` | `7` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_mod_broadcast", 15)
```

## What changed in the output

```text
x[flat 15]: 15 -> 16
z: [3, 2, 5] -> [3, 2, 5]
changed = 1
first [1, 1, 0]: 1 -> 2
```

## Try a different input position

```python
probe("test_mod_broadcast", 0)
```

```text
x[flat 0]: 0 -> 1
z: [3, 2, 5] -> [3, 2, 5]
changed = 1
first [0, 0, 0]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_mod_broadcast](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_mod_broadcast)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Mod in ONNX — mixed sign int32](/blog/ai-onnx-mod-mixed-sign-int32/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Both `Mod` runs report one change. Editing flat index 15 moves the output at `[1, 1, 0]` from `1` to `2`. Editing 0 changes `[0, 0, 0]` from `0` to `1`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_mod_broadcast` were swapped, what would a count-only test miss? How would you check both `[1, 1, 0]` and `[0, 0, 0]`?
