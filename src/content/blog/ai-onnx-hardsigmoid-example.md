---
title: "HardSigmoid in ONNX — a one-element change"
description: "Overlay the two outputs. Only one spot lights up beyond tolerance. Hold the other inputs fixed in test_hardsigmoid_example (opset 22) while flat index 1 of x goes from 0 to 1."
pubDate: 2026-11-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "把两份输出叠起来，容差之外只亮一个点。在 ONNX HardSigmoid 的 test_hardsigmoid_example 样例里，x 展平后下标 1 处的值从 0 改为 1，其余输入不动。"
---

Past either clipping boundary the local output can stay fixed.

At flat index 1 in `x`, change `0` to `1`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-1, 0, 1` |

Explicit node attributes are `{"alpha": 0.5, "beta": 0.6000000238418579}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_hardsigmoid_example", 1)
```

## What changed in the output

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 1
first [1]: 0.6 -> 1
```

## Try a different input position

```python
probe("test_hardsigmoid_example", 0)
```

```text
x[flat 0]: -1 -> 0
y: [3] -> [3]
changed = 1
first [0]: 0.1 -> 0.6
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_hardsigmoid_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_hardsigmoid_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [HardSigmoid in ONNX — default](/blog/ai-onnx-hardsigmoid-default/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Both `HardSigmoid` runs report one change. Editing flat index 1 moves the output at `[1]` from `0.6` to `1`. Editing 0 changes `[0]` from `0.1` to `0.6`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_hardsigmoid_example` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
