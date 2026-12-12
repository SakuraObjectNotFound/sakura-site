---
title: "Clip in ONNX — a one-element change (Clip)"
description: "Trace Clip on fixture test_clip_example at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-07-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察数值裁剪。固定 test_clip_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Values beyond the same bound can map to an identical output.

At flat index 1 in `x`, change `0` to `1`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-2, 0, 2` |
| `min` | `float32` | `[]` | `-1` |
| `max` | `float32` | `[]` | `1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_clip_example", 1)
```

## What changed in the output

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 1
first [1]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_clip_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_clip_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Clip in ONNX — inbounds](/blog/ai-onnx-clip-inbounds/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections
I would put the first checkpoint on `y` at `[1]`. It moves from `0` to `1`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `y`, 2 of 3 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
