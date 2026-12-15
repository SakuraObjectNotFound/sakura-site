---
title: "Mod in ONNX — mixed sign int32"
description: "A round of spot the difference with exactly one output value to circle. In test_mod_mixed_sign_int32 (opset 13), flat index 3 of x goes from 4 to 5."
pubDate: 2026-10-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在输出里玩找不同，这局只需圈一处。ONNX Mod（opset 13，test_mod_mixed_sign_int32）中，x 展平后下标 3 处的值从 4 改为 5。"
---

Sign and the chosen remainder convention matter around zero.

At flat index 3 in `x`, change `4` to `5`. One value changes in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int32` | `[6]` | `-4, 7, 5, 4` |
| `y` | `int32` | `[6]` | `2, -3, 8, -2` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_mod_mixed_sign_int32", 3)
```

## What changed in the output

```text
x[flat 3]: 4 -> 5
z: [6] -> [6]
changed = 1
first [3]: 0 -> -1
```

## Try a different input position

```python
probe("test_mod_mixed_sign_int32", 0)
```

```text
x[flat 0]: -4 -> -3
z: [6] -> [6]
changed = 1
first [0]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_mod_mixed_sign_int32](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_mod_mixed_sign_int32)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

Both `Mod` runs report one change. Editing flat index 3 moves the output at `[3]` from `0` to `-1`. Editing 0 changes `[0]` from `0` to `1`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_mod_mixed_sign_int32` were swapped, what would a count-only test miss? How would you check both `[3]` and `[0]`?
