---
title: "SoftmaxCrossEntropyLoss in ONNX — mean 3d"
description: "One pen, one circle. That covers every changed value in this output. Hold the other inputs fixed in test_sce_mean_3d (opset 13) while flat index 15 of x goes from 0.0871293 to 1.087129."
pubDate: 2026-12-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "对照表上只需要一支笔、一个圈，输出就这一处变了。在 ONNX SoftmaxCrossEntropyLoss 的 test_sce_mean_3d 样例里，x 展平后下标 15 处的值从 0.0871293 改为 1.087129，其余输入不动。"
---

A changed class logit can affect the loss even when its class is not the target.

At flat index 15 in `x`, change `0.0871293` to `1.087129`. One value changes in `z`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 5, 2]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `y` | `int64` | `[3, 2]` | `3, 3, 2, 4` |

Explicit node attributes are `{"reduction": "mean"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_sce_mean_3d", 15)
```

## What changed in the output

```text
x[flat 15]: 0.0871293 -> 1.087129
z: [] -> []
changed = 1
first []: 1.692594 -> 1.721238
```

## Try a different input position

```python
probe("test_sce_mean_3d", 0)
```

```text
x[flat 0]: 0.5488135 -> 1.548814
z: [] -> []
changed = 1
first []: 1.692594 -> 1.739039
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_sce_mean_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sce_mean_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [SoftmaxCrossEntropyLoss in ONNX — none](/blog/ai-onnx-sce-none/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Edits at flat indices 15 and 0 both reach `[]` in `z`. Its original value of `1.692594` becomes `1.721238` and `1.739039` in the separate runs. One output position can respond to more than one input.

## A question to consider

In `test_sce_mean_3d`, change both inputs together. Could you predict the change at `[]` by adding the two separate effects?
