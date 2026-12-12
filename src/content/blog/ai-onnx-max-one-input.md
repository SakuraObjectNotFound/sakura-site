---
title: "Max in ONNX — one input"
description: "Trace Max on fixture test_max_one_input at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-12-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察逐元素最大值。固定 test_max_one_input 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Changing a losing operand can leave the winning value untouched.

At flat index 1 in `data_0`, change `2` to `3`. One value changes in `result`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data_0` | `float32` | `[3]` | `3, 2, 1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_max_one_input", 1)
```

## What changed in the output

```text
data_0[flat 1]: 2 -> 3
result: [3] -> [3]
changed = 1
first [1]: 2 -> 3
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_max_one_input](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_max_one_input)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Max in ONNX — int32](/blog/ai-onnx-max-int32/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections
I would put the first checkpoint on `result` at `[1]`. It moves from `2` to `3`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `result`, 2 of 3 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
