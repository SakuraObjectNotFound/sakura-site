---
title: "GatherElements in ONNX — 1"
description: "The detective comes back empty-handed. Every difference is within tolerance. In test_gather_elements_1 (opset 13), flat index 4 of data goes from 5 to 6."
pubDate: 2026-10-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "数值侦探这次空手而归，逐项检查也没有差异越过容差。ONNX GatherElements（opset 13，test_gather_elements_1）中，data 展平后下标 4 处的值从 5 改为 6。"
---

Each output follows a coordinate assembled from its index tensor and the selected axis.

At flat index 4 in `data`, change `5` to `6`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 3]` | `1, 2, 3, 4` |
| `indices` | `int64` | `[2, 3]` | `1, 2, 0, 2` |

Explicit node attributes are `{"axis": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gather_elements_1", 4)
```

## What changed in the output

```text
data[flat 4]: 5 -> 6
y: [2, 3] -> [2, 3]
changed = 0
```

## Try a different input position

```python
probe("test_gather_elements_1", 0)
```

```text
data[flat 0]: 1 -> 2
y: [2, 3] -> [2, 3]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gather_elements_1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gather_elements_1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [GatherElements in ONNX — 0](/blog/ai-onnx-gather-elements-0/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

In `GatherElements`, neither the first edit (`5` to `6`) nor the second (`1` to `2`) changed `y` beyond tolerance. That covers just two changes, at indices 4 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_gather_elements_1`. Which value would you change first to make at least one difference visible in `y`, and why?
