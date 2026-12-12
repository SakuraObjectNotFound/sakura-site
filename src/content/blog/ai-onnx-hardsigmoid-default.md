---
title: "HardSigmoid in ONNX — default"
description: "Trace HardSigmoid on fixture test_hardsigmoid_default at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-05-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察分段线性的门。固定 test_hardsigmoid_default 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Past either clipping boundary the local output can stay fixed.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_hardsigmoid_default", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0.5309895 -> 0.7309895
```

## Try a different input position

```python
probe("test_hardsigmoid_default", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 0.8528105 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_hardsigmoid_default](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_hardsigmoid_default)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Both `HardSigmoid` runs report one change. Editing flat index 30 moves the output at `[1, 2, 0]` from `0.5309895` to `0.7309895`. Editing 0 changes `[0, 0, 0]` from `0.8528105` to `1`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_hardsigmoid_default` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0]` and `[0, 0, 0]`?
