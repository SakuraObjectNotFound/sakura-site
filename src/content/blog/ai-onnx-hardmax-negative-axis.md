---
title: "Hardmax in ONNX — negative axis"
description: "Hold the other inputs fixed in test_hardmax_negative_axis (opset 13) while flat index 30 of x goes from 0.1549474 to 1.154947. Spot the difference gets busy with 2 changed output values."
pubDate: 2026-02-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Hardmax 的 test_hardmax_negative_axis 样例里，x 展平后下标 30 处的值从 0.1549474 改为 1.154947，其余输入不动。找不同有点费眼睛，这一轮输出共变了 2 处。"
---

A score can move while the winning position keeps the same one-hot mask.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. 2 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"axis": -1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_hardmax_negative_axis", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 2
first [1, 2, 0]: 0 -> 1
```

## Try a different input position

```python
probe("test_hardmax_negative_axis", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 2
first [0, 0, 0]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_hardmax_negative_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_hardmax_negative_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Hardmax in ONNX — axis 2](/blog/ai-onnx-hardmax-axis-2/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

I changed flat indices 30 and 0 of `x` in separate `Hardmax` runs. Each run changed 2 entries in `y`. The first reported coordinates were `[1, 2, 0]` and `[0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

Compare this run with [`test_hardmax_axis_2`](/blog/ai-onnx-hardmax-axis-2/). Start with `axis` (`-1` here, `2` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_hardmax_negative_axis`, can `first` tell you how much the two sets of 2 positions overlap? Which indices would you retain?
