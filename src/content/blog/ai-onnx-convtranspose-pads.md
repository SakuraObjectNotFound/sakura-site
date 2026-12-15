---
title: "ConvTranspose in ONNX — pads"
description: "One edit in the log, 18 changed output values on the tally. Hold the other inputs fixed in test_convtranspose_pads (opset 22) while flat index 4 of X goes from 4 to 5."
pubDate: 2026-04-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入端只改一笔，输出端的清单却有 18 行变化要记。在 ONNX ConvTranspose 的 test_convtranspose_pads 样例里，X 展平后下标 4 处的值从 4 改为 5，其余输入不动。"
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

## Try a different input position

```python
probe("test_convtranspose_pads", 0)
```

```text
X[flat 0]: 0 -> 1
Y: [1, 2, 7, 3] -> [1, 2, 7, 3]
changed = 4
first [0, 0, 0, 0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_convtranspose_pads](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_convtranspose_pads)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ConvTranspose in ONNX — a one-element change](/blog/ai-onnx-convtranspose/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Each run starts from the original `ConvTranspose` fixture. Perturbing `X` at flat index 4 (`4` to `5`) changes 18 entries in `Y`, compared with 4 at index 0 (`0` to `1`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_convtranspose_pads`, use the same starting value at indices 4 and 0 and repeat both runs. Would the counts follow the values or the positions?
