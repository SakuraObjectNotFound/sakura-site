---
title: "Slice in ONNX — neg"
description: "Trace Slice on fixture test_slice_neg at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-01-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察对轴切片。固定 test_slice_neg 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A changed element outside the selected slice cannot reach the result.

At flat index 500 in `x`, change `0.3827324` to `1.382732`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[20, 10, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `starts` | `int64` | `[1]` | `0` |
| `ends` | `int64` | `[1]` | `-1` |
| `axes` | `int64` | `[1]` | `1` |
| `steps` | `int64` | `[1]` | `1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_slice_neg", 500)
```

## What changed in the output

```text
x[flat 500]: 0.3827324 -> 1.382732
y: [20, 9, 5] -> [20, 9, 5]
changed = 1
first [10, 0, 0]: 0.3827324 -> 1.382732
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_slice_neg](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_slice_neg)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections
I would put the first checkpoint on `y` at `[10, 0, 0]`. It moves from `0.3827324` to `1.382732`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `y`, 899 of 900 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
