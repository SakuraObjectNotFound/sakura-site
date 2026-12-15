---
title: "OneHot in ONNX — with axis"
description: "One edit in the log, 2 changed output values on the tally. In test_onehot_with_axis (opset 11), flat index 2 of indices goes from 2 to 3."
pubDate: 2026-03-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入端只改一笔，输出端的清单却有 2 行变化要记。ONNX OneHot（opset 11，test_onehot_with_axis）中，indices 展平后下标 2 处的值从 2 改为 3。"
---

An index change can switch off one class position and switch on another.

At flat index 2 in `indices`, change `2` to `3`. 2 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `indices` | `float32` | `[2, 2]` | `1, 9, 2, 4` |
| `depth` | `float32` | `[]` | `10` |
| `values` | `float32` | `[2]` | `1, 3` |

Explicit node attributes are `{"axis": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_onehot_with_axis", 2)
```

## What changed in the output

```text
indices[flat 2]: 2 -> 3
y: [2, 10, 2] -> [2, 10, 2]
changed = 2
first [1, 2, 0]: 3 -> 1
```

## Try a different input position

```python
probe("test_onehot_with_axis", 0)
```

```text
indices[flat 0]: 1 -> 2
y: [2, 10, 2] -> [2, 10, 2]
changed = 2
first [0, 1, 0]: 3 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_onehot_with_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_onehot_with_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

I changed flat indices 2 and 0 of `indices` in separate `OneHot` runs. Each run changed 2 entries in `y`. The first reported coordinates were `[1, 2, 0]` and `[0, 1, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

Compare this run with [`test_onehot_with_negative_axis`](/blog/ai-onnx-onehot-with-negative-axis/). Start with `axis` (`1` here, `-2` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_onehot_with_axis`, can `first` tell you how much the two sets of 2 positions overlap? Which indices would you retain?
