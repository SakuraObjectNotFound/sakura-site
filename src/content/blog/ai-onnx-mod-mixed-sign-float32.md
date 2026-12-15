---
title: "Mod in ONNX — mixed sign float32"
description: "Hold the other inputs fixed in test_mod_mixed_sign_float32 (opset 13) while flat index 3 of x goes from 4.3 to 5.3. Guess how far the change travels. The output count stops at one."
pubDate: 2026-12-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Mod 的 test_mod_mixed_sign_float32 样例里，x 展平后下标 3 处的值从 4.3 改为 5.3，其余输入不动。先猜变化会传多远。揭晓答案，输出只动了一处。"
---

Sign and the chosen remainder convention matter around zero.

At flat index 3 in `x`, change `4.3` to `5.3`. One value changes in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[6]` | `-4.3, 7.2, 5, 4.3` |
| `y` | `float32` | `[6]` | `2.1, -3.4, 8, -2.1` |

Explicit node attributes are `{"fmod": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_mod_mixed_sign_float32", 3)
```

## What changed in the output

```text
x[flat 3]: 4.3 -> 5.3
z: [6] -> [6]
changed = 1
first [3]: 0.1000004 -> 1.1
```

## Try a different input position

```python
probe("test_mod_mixed_sign_float32", 0)
```

```text
x[flat 0]: -4.3 -> -3.3
z: [6] -> [6]
changed = 1
first [0]: -0.1000004 -> -1.2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_mod_mixed_sign_float32](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_mod_mixed_sign_float32)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Mod in ONNX — broadcast](/blog/ai-onnx-mod-broadcast/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Both `Mod` runs report one change. Editing flat index 3 moves the output at `[3]` from `0.1000004` to `1.1`. Editing 0 changes `[0]` from `-0.1000004` to `-1.2`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_mod_mixed_sign_float32` were swapped, what would a count-only test miss? How would you check both `[3]` and `[0]`?
