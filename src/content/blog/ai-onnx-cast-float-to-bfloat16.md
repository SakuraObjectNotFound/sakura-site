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

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_cast_FLOAT_to_BFLOAT16](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_cast_FLOAT_to_BFLOAT16)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Cast in ONNX — FLOAT to FLOAT16](/blog/ai-onnx-cast-float-to-float16/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections
I would put the first checkpoint on `output` at `[1, 2]`. It moves from `15959` to `16282`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `output`, 11 of 12 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
