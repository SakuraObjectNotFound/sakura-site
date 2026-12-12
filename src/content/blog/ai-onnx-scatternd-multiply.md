---
title: "ScatterND in ONNX — multiply"
description: "Trace ScatterND on fixture test_scatternd_multiply at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-04-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察按多维坐标写入。固定 test_scatternd_multiply 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A scatter update may replace all or part of a selected slice.

At flat index 32 in `data`, change `8` to `9`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[4, 4, 4]` | `1, 2, 3, 4` |
| `indices` | `int64` | `[2, 1]` | `0, 0` |
| `updates` | `float32` | `[2, 4, 4]` | `5, 5, 5, 5` |

Explicit node attributes are `{"reduction": "mul"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_scatternd_multiply", 32)
```

## What changed in the output

```text
data[flat 32]: 8 -> 9
y: [4, 4, 4] -> [4, 4, 4]
changed = 1
first [2, 0, 0]: 8 -> 9
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_scatternd_multiply](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_scatternd_multiply)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ScatterND in ONNX — add](/blog/ai-onnx-scatternd-add/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections
I would put the first checkpoint on `y` at `[2, 0, 0]`. It moves from `8` to `9`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `y`, 63 of 64 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
