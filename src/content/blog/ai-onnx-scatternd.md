---
title: "ScatterND in ONNX — a one-element change"
description: "Trace ScatterND on fixture test_scatternd at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-09-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察按多维坐标写入。固定 test_scatternd 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A scatter update may replace all or part of a selected slice.

At flat index 32 in `data`, change `8` to `9`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[4, 4, 4]` | `1, 2, 3, 4` |
| `indices` | `int64` | `[2, 1]` | `0, 2` |
| `updates` | `float32` | `[2, 4, 4]` | `5, 5, 5, 5` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_scatternd", 32)
```

## What changed in the output

```text
data[flat 32]: 8 -> 9
y: [4, 4, 4] -> [4, 4, 4]
changed = 0
```

## Try a different input position

```python
probe("test_scatternd", 0)
```

```text
data[flat 0]: 1 -> 2
y: [4, 4, 4] -> [4, 4, 4]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_scatternd](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_scatternd)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ScatterND in ONNX — min](/blog/ai-onnx-scatternd-min/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

In `ScatterND`, neither the first edit (`8` to `9`) nor the second (`1` to `2`) changed `y` beyond tolerance. That covers just two changes, at indices 32 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_scatternd`. Which value would you change first to make at least one difference visible in `y`, and why?
