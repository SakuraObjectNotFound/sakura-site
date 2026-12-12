---
title: "Softmax in ONNX — a one-element change"
description: "Trace Softmax on fixture test_softmax_example at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-01-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察归一化概率。固定 test_softmax_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Changing one logit can move the probabilities of other classes in the same slice.

At flat index 1 in `x`, change `0` to `1`. 3 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3]` | `-1, 0, 1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_softmax_example", 1)
```

## What changed in the output

```text
x[flat 1]: 0 -> 1
y: [1, 3] -> [1, 3]
changed = 3
first [0, 0]: 0.09003057 -> 0.06337893
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_softmax_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_softmax_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections
I would put the first checkpoint on `y` at `[0, 0]`. It moves from `0.09003057` to `0.06337893`, with 3 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
All 3 values in `y` changed. Can you find an input for which at least one stays the same?
