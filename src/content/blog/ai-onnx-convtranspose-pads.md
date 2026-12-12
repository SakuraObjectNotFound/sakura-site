---
title: "ConvTranspose in ONNX — pads"
description: "Trace ConvTranspose on fixture test_convtranspose_pads at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-04-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察转置卷积。固定 test_convtranspose_pads 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

One input position distributes contributions across the output kernel footprint.

At flat index 4 in `X`, change `4` to `5`. 18 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 3, 3]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 2, 3, 3]` | `1, 1, 1, 1` |

Explicit node attributes are `{"pads": [1, 2, 1, 2], "strides": [3, 2]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_convtranspose_pads", 4)
```

## What changed in the output

```text
X[flat 4]: 4 -> 5
Y: [1, 2, 7, 3] -> [1, 2, 7, 3]
changed = 18
first [0, 0, 2, 0]: 7 -> 8
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_convtranspose_pads](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_convtranspose_pads)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ConvTranspose in ONNX — a one-element change](/blog/ai-onnx-convtranspose/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections
I would put the first checkpoint on `Y` at `[0, 0, 2, 0]`. It moves from `7` to `8`, with 18 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
In `Y`, 24 of 42 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
