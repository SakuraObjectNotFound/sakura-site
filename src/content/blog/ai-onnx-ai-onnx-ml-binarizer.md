---
title: "Binarizer in ONNX — ai onnx ml binarizer"
description: "Hold the other inputs fixed in test_ai_onnx_ml_binarizer (opset 1) while flat index 30 of X goes from 0.1549474 to 1.154947. One pen, one circle. That covers every changed value in this output."
pubDate: 2026-10-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Binarizer 的 test_ai_onnx_ml_binarizer 样例里，X 展平后下标 30 处的值从 0.1549474 改为 1.154947，其余输入不动。对照表上只需要一支笔、一个圈，输出就这一处变了。"
---

An input change must cross the threshold to alter the binary output.

At flat index 30 in `X`, change `0.1549474` to `1.154947`. One value changes in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"threshold": 1.0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_ai_onnx_ml_binarizer", 30)
```

## What changed in the output

```text
X[flat 30]: 0.1549474 -> 1.154947
Y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0 -> 1
```

## Try a different input position

```python
probe("test_ai_onnx_ml_binarizer", 0)
```

```text
X[flat 0]: 1.764052 -> 2.764052
Y: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_ai_onnx_ml_binarizer](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_ai_onnx_ml_binarizer)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

Each run starts from the original `Binarizer` fixture. Perturbing `X` at flat index 30 (`0.1549474` to `1.154947`) changes one entry in `Y`, compared with 0 at index 0 (`1.764052` to `2.764052`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_ai_onnx_ml_binarizer`, use the same starting value at indices 30 and 0 and repeat both runs. Would the counts follow the values or the positions?
