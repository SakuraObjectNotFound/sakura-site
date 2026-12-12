---
title: "Unsqueeze in ONNX — three axes"
description: "Trace Unsqueeze on fixture test_unsqueeze_three_axes at opset 23. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-07-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 23 号算子集中观察插入单例维度。固定 test_unsqueeze_three_axes 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The data retains its order while new unit-length axes shift the coordinate labels.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `axes` | `int64` | `[3]` | `2, 4, 5` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_unsqueeze_three_axes", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 1, 5, 1, 1] -> [3, 4, 1, 5, 1, 1]
changed = 1
first [1, 2, 0, 0, 0, 0]: 0.1549474 -> 1.154947
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_unsqueeze_three_axes](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_unsqueeze_three_axes)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Unsqueeze in ONNX — axis 0](/blog/ai-onnx-unsqueeze-axis-0/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections
I would put the first checkpoint on `y` at `[1, 2, 0, 0, 0, 0]`. It moves from `0.1549474` to `1.154947`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `y`, 59 of 60 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
