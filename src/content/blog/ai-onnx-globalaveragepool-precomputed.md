---
title: "GlobalAveragePool in ONNX — precomputed"
description: "Trace GlobalAveragePool on fixture test_globalaveragepool_precomputed at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-09-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察全局平均池化。固定 test_globalaveragepool_precomputed 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A small input change can be diluted across the spatial extent of one channel.

At flat index 4 in `x`, change `5` to `6`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 3, 3]` | `1, 2, 3, 4` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_globalaveragepool_precomputed", 4)
```

## What changed in the output

```text
x[flat 4]: 5 -> 6
y: [1, 1, 1, 1] -> [1, 1, 1, 1]
changed = 1
first [0, 0, 0, 0]: 5 -> 5.111111
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_globalaveragepool_precomputed](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_globalaveragepool_precomputed)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [GlobalAveragePool in ONNX — a one-element change](/blog/ai-onnx-globalaveragepool/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections
I would put the first checkpoint on `y` at `[0, 0, 0, 0]`. It moves from `5` to `5.111111`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
All 1 values in `y` changed. Can you find an input for which at least one stays the same?
