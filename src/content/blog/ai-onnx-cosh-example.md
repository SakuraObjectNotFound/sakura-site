---
title: "Cosh in ONNX — a one-element change, input shape [3]"
description: "Trace Cosh on fixture test_cosh_example at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-12-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察双曲余弦。固定 test_cosh_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Positive and negative arguments of equal magnitude have the same result.

At flat index 1 in `x`, change `0` to `1`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-1, 0, 1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_cosh_example", 1)
```

## What changed in the output

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 1
first [1]: 1 -> 1.543081
```

## Try a different input position

```python
probe("test_cosh_example", 0)
```

```text
x[flat 0]: -1 -> 0
y: [3] -> [3]
changed = 1
first [0]: 1.543081 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_cosh_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_cosh_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Cosh in ONNX — a one-element change](/blog/ai-onnx-cosh/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Both `Cosh` runs report one change. Editing flat index 1 moves the output at `[1]` from `1` to `1.543081`. Editing 0 changes `[0]` from `1.543081` to `1`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_cosh_example` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
