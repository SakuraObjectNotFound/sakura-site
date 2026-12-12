---
title: "GatherElements in ONNX — 1"
description: "Trace GatherElements on fixture test_gather_elements_1 at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察按元素索引。固定 test_gather_elements_1 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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
