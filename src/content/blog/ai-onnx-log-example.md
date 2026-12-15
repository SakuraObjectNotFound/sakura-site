---
title: "Log in ONNX — a one-element change"
description: "One edit, one changed output value. Do the indices match too? Hold the other inputs fixed in test_log_example (opset 13) while flat index 1 of x goes from 10 to 11."
pubDate: 2026-02-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "改一个，动一个。可它们的下标也一样吗？在 ONNX Log 的 test_log_example 样例里，x 展平后下标 1 处的值从 10 改为 11，其余输入不动。"
---

For real finite outputs, check the positive domain before comparing magnitudes.

At flat index 1 in `x`, change `10` to `11`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[2]` | `1, 10` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_log_example", 1)
```

## What changed in the output

```text
x[flat 1]: 10 -> 11
y: [2] -> [2]
changed = 1
first [1]: 2.302585 -> 2.397895
```

## Try a different input position

```python
probe("test_log_example", 0)
```

```text
x[flat 0]: 1 -> 2
y: [2] -> [2]
changed = 1
first [0]: 0 -> 0.6931472
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_log_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_log_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Both `Log` runs report one change. Editing flat index 1 moves the output at `[1]` from `2.302585` to `2.397895`. Editing 0 changes `[0]` from `0` to `0.6931472`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_log_example` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
