---
title: "Not in ONNX — 2d"
description: "In test_not_2d (opset 1), flat index 6 of x goes from True to False. Overlay the two outputs. Only one spot lights up beyond tolerance."
pubDate: 2026-05-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX Not（opset 1，test_not_2d）中，x 展平后下标 6 处的值从 True 改为 False。把两份输出叠起来，容差之外只亮一个点。"
---

The output retains the input layout and reverses truth values.

At flat index 6 in `x`, change `True` to `False`. One value changes in `not`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `bool` | `[3, 4]` | `True, True, True, True` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_not_2d", 6)
```

## What changed in the output

```text
x[flat 6]: True -> False
not: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: False -> True
```

## Try a different input position

```python
probe("test_not_2d", 0)
```

```text
x[flat 0]: True -> False
not: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: False -> True
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_not_2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_not_2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Not in ONNX — 4d](/blog/ai-onnx-not-4d/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Both `Not` runs report one change. Editing flat index 6 moves the output at `[1, 2]` from `False` to `True`. Editing 0 changes `[0, 0]` from `False` to `True`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_not_2d` were swapped, what would a count-only test miss? How would you check both `[1, 2]` and `[0, 0]`?
