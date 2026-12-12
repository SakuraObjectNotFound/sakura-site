---
title: "Cast in ONNX — FLOAT16 to DOUBLE"
description: "Trace Cast on fixture test_cast_FLOAT16_to_DOUBLE at opset 23. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-04-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 23 号算子集中观察类型转换。固定 test_cast_FLOAT16_to_DOUBLE 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Inspect the destination type alongside the numbers. Rounding and representability matter.

At flat index 6 in `input`, change `0.6977539` to `1.697266`. One value changes in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float16` | `[3, 4]` | `0.6123047, 0.6166992, 0.9438477, 0.6816406` |

Explicit node attributes are `{"to": 11}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_cast_FLOAT16_to_DOUBLE", 6)
```

## What changed in the output

```text
input[flat 6]: 0.6977539 -> 1.697266
output: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: 0.6977539 -> 1.697266
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_cast_FLOAT16_to_DOUBLE](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_cast_FLOAT16_to_DOUBLE)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections
I would put the first checkpoint on `output` at `[1, 2]`. It moves from `0.6977539` to `1.697266`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `output`, 11 of 12 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
