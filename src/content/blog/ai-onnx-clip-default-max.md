---
title: "Clip in ONNX — default max"
description: "Trace Clip on fixture test_clip_default_max at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-02-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察数值裁剪。固定 test_clip_default_max 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Values beyond the same bound can map to an identical output.

At flat index 30 in `x`, change `-0.4031769` to `0.5968231`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `-0.6724604, -0.3595532, -0.8131463, -1.726283` |
| `max` | `float32` | `[]` | `0` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_clip_default_max", 30)
```

## What changed in the output

```text
x[flat 30]: -0.4031769 -> 0.5968231
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: -0.4031769 -> 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_clip_default_max](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_clip_default_max)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections
I would put the first checkpoint on `y` at `[1, 2, 0]`. It moves from `-0.4031769` to `0`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `y`, 59 of 60 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
