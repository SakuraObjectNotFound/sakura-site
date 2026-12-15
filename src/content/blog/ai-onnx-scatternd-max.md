---
title: "ScatterND in ONNX — max"
description: "One pen, one circle. That covers every changed value in this output. Hold the other inputs fixed in test_scatternd_max (opset 18) while flat index 32 of data goes from 8 to 9."
pubDate: 2026-05-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "对照表上只需要一支笔、一个圈，输出就这一处变了。在 ONNX ScatterND 的 test_scatternd_max 样例里，data 展平后下标 32 处的值从 8 改为 9，其余输入不动。"
---

A scatter update may replace all or part of a selected slice.

At flat index 32 in `data`, change `8` to `9`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[4, 4, 4]` | `1, 2, 3, 4` |
| `indices` | `int64` | `[2, 1]` | `0, 0` |
| `updates` | `float32` | `[2, 4, 4]` | `5, 5, 5, 5` |

Explicit node attributes are `{"reduction": "max"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_scatternd_max", 32)
```

## What changed in the output

```text
data[flat 32]: 8 -> 9
y: [4, 4, 4] -> [4, 4, 4]
changed = 1
first [2, 0, 0]: 8 -> 9
```

## Try a different input position

```python
probe("test_scatternd_max", 0)
```

```text
data[flat 0]: 1 -> 2
y: [4, 4, 4] -> [4, 4, 4]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_scatternd_max](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_scatternd_max)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ScatterND in ONNX — multiply](/blog/ai-onnx-scatternd-multiply/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Each run starts from the original `ScatterND` fixture. Perturbing `data` at flat index 32 (`8` to `9`) changes one entry in `y`, compared with 0 at index 0 (`1` to `2`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_scatternd_min`](/blog/ai-onnx-scatternd-min/). Start with `reduction` (`"max"` here, `"min"` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_scatternd_max`, use the same starting value at indices 32 and 0 and repeat both runs. Would the counts follow the values or the positions?
