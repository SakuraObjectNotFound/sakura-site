---
title: "Clip in ONNX — default inbounds"
description: "Trace Clip on fixture test_clip_default_inbounds at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察数值裁剪。固定 test_clip_default_inbounds 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Values beyond the same bound can map to an identical output.

At flat index 1 in `x`, change `0` to `1`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-1, 0, 1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_clip_default_inbounds", 1)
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
probe("test_clip_default_inbounds", 0)
```

```text
x[flat 0]: -1 -> 0
y: [3] -> [3]
changed = 1
first [0]: -1 -> 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_clip_default_inbounds](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_clip_default_inbounds)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Clip in ONNX — a one-element change](/blog/ai-onnx-clip-example/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

Both `Clip` runs report one change. Editing flat index 1 moves the output at `[1]` from `0` to `1`. Editing 0 changes `[0]` from `-1` to `0`. A count alone would miss a misplaced value.

Compare the inputs here (`float32 [3]`) with those in [`test_clip_inbounds`](/blog/ai-onnx-clip-inbounds/) (`float32 [3], float32 [], float32 []`). Map the flat offsets back to coordinates before comparing the two edits.

## A question to consider

If the two results in `test_clip_default_inbounds` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
