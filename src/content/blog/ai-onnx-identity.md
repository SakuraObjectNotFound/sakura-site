---
title: "Identity in ONNX — a one-element change"
description: "Hold the other inputs fixed in test_identity (opset 23) while flat index 2 of x goes from 3 to 4. Overlay the two outputs. Only one spot lights up beyond tolerance."
pubDate: 2026-11-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Identity 的 test_identity 样例里，x 展平后下标 2 处的值从 3 改为 4，其余输入不动。把两份输出叠起来，容差之外只亮一个点。"
---

Input and output should agree element by element, including shape and type.

At flat index 2 in `x`, change `3` to `4`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 2, 2]` | `1, 2, 3, 4` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_identity", 2)
```

## What changed in the output

```text
x[flat 2]: 3 -> 4
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 1
first [0, 0, 1, 0]: 3 -> 4
```

## Try a different input position

```python
probe("test_identity", 0)
```

```text
x[flat 0]: 1 -> 2
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 1
first [0, 0, 0, 0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_identity](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_identity)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Both `Identity` runs report one change. Editing flat index 2 moves the output at `[0, 0, 1, 0]` from `3` to `4`. Editing 0 changes `[0, 0, 0, 0]` from `1` to `2`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_identity` were swapped, what would a count-only test miss? How would you check both `[0, 0, 1, 0]` and `[0, 0, 0, 0]`?
