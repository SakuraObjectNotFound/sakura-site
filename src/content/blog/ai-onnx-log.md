---
title: "Log in ONNX — a one-element change, input shape [3, 4, 5]"
description: "Overlay the two outputs. Only one spot lights up beyond tolerance. Hold the other inputs fixed in test_log (opset 13) while flat index 30 of x goes from 1.167597 to 2.167597."
pubDate: 2026-09-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "把两份输出叠起来，容差之外只亮一个点。在 ONNX Log 的 test_log 样例里，x 展平后下标 30 处的值从 1.167597 改为 2.167597，其余输入不动。"
---

For real finite outputs, check the positive domain before comparing magnitudes.

At flat index 30 in `x`, change `1.167597` to `2.167597`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `5.83604, 1.492059, 2.661096, 9.401725` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_log", 30)
```

## What changed in the output

```text
x[flat 30]: 1.167597 -> 2.167597
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0.1549474 -> 0.773619
```

## Try a different input position

```python
probe("test_log", 0)
```

```text
x[flat 0]: 5.83604 -> 6.83604
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 1.764052 -> 1.922209
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_log](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_log)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Log in ONNX — a one-element change](/blog/ai-onnx-log-example/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Both `Log` runs report one change. Editing flat index 30 moves the output at `[1, 2, 0]` from `0.1549474` to `0.773619`. Editing 0 changes `[0, 0, 0]` from `1.764052` to `1.922209`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_log` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0]` and `[0, 0, 0]`?
