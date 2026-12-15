---
title: "Clip in ONNX — inbounds"
description: "One edit in, exactly one changed value out. A coincidence? Hold the other inputs fixed in test_clip_inbounds (opset 13) while flat index 1 of x goes from 0 to 1."
pubDate: 2026-06-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入换了个数，输出也恰好只换了一个。巧合吗？在 ONNX Clip 的 test_clip_inbounds 样例里，x 展平后下标 1 处的值从 0 改为 1，其余输入不动。"
---

Values beyond the same bound can map to an identical output.

At flat index 1 in `x`, change `0` to `1`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-1, 0, 1` |
| `min` | `float32` | `[]` | `-5` |
| `max` | `float32` | `[]` | `5` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_clip_inbounds", 1)
```

## What changed in the output

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 1
first [1]: 0 -> 1
```

## Try a different input position

```python
probe("test_clip_inbounds", 0)
```

```text
x[flat 0]: -1 -> 0
y: [3] -> [3]
changed = 1
first [0]: -1 -> 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_clip_inbounds](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_clip_inbounds)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Clip in ONNX — default max](/blog/ai-onnx-clip-default-max/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

Both `Clip` runs report one change. Editing flat index 1 moves the output at `[1]` from `0` to `1`. Editing 0 changes `[0]` from `-1` to `0`. A count alone would miss a misplaced value.

Compare the inputs here (`float32 [3], float32 [], float32 []`) with those in [`test_clip_default_inbounds`](/blog/ai-onnx-clip-default-inbounds/) (`float32 [3]`). Map the flat offsets back to coordinates before comparing the two edits.

## A question to consider

If the two results in `test_clip_inbounds` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
