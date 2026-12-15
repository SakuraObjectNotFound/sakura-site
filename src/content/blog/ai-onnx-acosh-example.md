---
title: "Acosh in ONNX — a one-element change"
description: "Hold the other inputs fixed in test_acosh_example (opset 22) while flat index 1 of x goes from 2.718282 to 3.718282. Just one footprint at the output clears the tolerance."
pubDate: 2026-09-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Acosh 的 test_acosh_example 样例里，x 展平后下标 1 处的值从 2.718282 改为 3.718282，其余输入不动。输出端只留下一枚超过容差的脚印。"
---

Real outputs require inputs at least one.

At flat index 1 in `x`, change `2.718282` to `3.718282`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3]` | `10, 2.718282, 1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_acosh_example", 1)
```

## What changed in the output

```text
x[flat 1]: 2.718282 -> 3.718282
y: [3] -> [3]
changed = 1
first [1]: 1.657454 -> 1.987815
```

## Try a different input position

```python
probe("test_acosh_example", 0)
```

```text
x[flat 0]: 10 -> 11
y: [3] -> [3]
changed = 1
first [0]: 2.993223 -> 3.08897
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_acosh_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_acosh_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Both `Acosh` runs report one change. Editing flat index 1 moves the output at `[1]` from `1.657454` to `1.987815`. Editing 0 changes `[0]` from `2.993223` to `3.08897`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_acosh_example` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
