---
title: "And in ONNX — bcast4v3d"
description: "Trace And on fixture test_and_bcast4v3d at opset 7. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-01-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 7 号算子集中观察逻辑与。固定 test_and_bcast4v3d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The other input masks a change wherever its value is false.

At flat index 180 in `x`, change `False` to `True`. One value changes in `and`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `bool` | `[3, 4, 5, 6]` | `False, False, False, False` |
| `y` | `bool` | `[4, 5, 6]` | `True, False, False, True` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_and_bcast4v3d", 180)
```

## What changed in the output

```text
x[flat 180]: False -> True
and: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 1
first [1, 2, 0, 0]: False -> True
```

## Try a different input position

```python
probe("test_and_bcast4v3d", 0)
```

```text
x[flat 0]: False -> True
and: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 1
first [0, 0, 0, 0]: False -> True
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_and_bcast4v3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_and_bcast4v3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

Both `And` runs report one change. Editing flat index 180 moves the output at `[1, 2, 0, 0]` from `False` to `True`. Editing 0 changes `[0, 0, 0, 0]` from `False` to `True`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_and_bcast4v3d` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0, 0]` and `[0, 0, 0, 0]`?
