---
title: "Pad in ONNX — constant pad"
description: "Hold the other inputs fixed in test_constant_pad (opset 23) while flat index 30 of x goes from 0.1549474 to 1.154947. One pen, one circle. That covers every changed value in this output."
pubDate: 2026-06-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Pad 的 test_constant_pad 样例里，x 展平后下标 30 处的值从 0.1549474 改为 1.154947，其余输入不动。对照表上只需要一支笔、一个圈，输出就这一处变了。"
---

The padding mode determines whether edge values are copied, reflected or replaced by a constant.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `pads` | `int64` | `[8]` | `0, 0, 1, 3` |
| `value` | `float32` | `[]` | `1.2` |

Explicit node attributes are `{"mode": "constant"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_constant_pad", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [1, 3, 7, 12] -> [1, 3, 7, 12]
changed = 1
first [0, 1, 3, 3]: 0.1549474 -> 1.154947
```

## Try a different input position

```python
probe("test_constant_pad", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [1, 3, 7, 12] -> [1, 3, 7, 12]
changed = 1
first [0, 0, 1, 3]: 1.764052 -> 2.764052
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_constant_pad](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_constant_pad)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Pad in ONNX — reflect pad](/blog/ai-onnx-reflect-pad/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

Both `Pad` runs report one change. Editing flat index 30 moves the output at `[0, 1, 3, 3]` from `0.1549474` to `1.154947`. Editing 0 changes `[0, 0, 1, 3]` from `1.764052` to `2.764052`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_constant_pad` were swapped, what would a count-only test miss? How would you check both `[0, 1, 3, 3]` and `[0, 0, 1, 3]`?
