---
title: "Sum in ONNX — a one-element change"
description: "Trace Sum on fixture test_sum_example at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-11-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察多张量逐点求和。固定 test_sum_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

An input change contributes at matching positions in the addition.

At flat index 1 in `data_0`, change `0` to `1`. One value changes in `result`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data_0` | `float32` | `[3]` | `3, 0, 2` |
| `data_1` | `float32` | `[3]` | `1, 3, 4` |
| `data_2` | `float32` | `[3]` | `2, 6, 6` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_sum_example", 1)
```

## What changed in the output

```text
data_0[flat 1]: 0 -> 1
result: [3] -> [3]
changed = 1
first [1]: 9 -> 10
```

## Try a different input position

```python
probe("test_sum_example", 0)
```

```text
data_0[flat 0]: 3 -> 4
result: [3] -> [3]
changed = 1
first [0]: 6 -> 7
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_sum_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sum_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Sum in ONNX — two inputs](/blog/ai-onnx-sum-two-inputs/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Both `Sum` runs report one change. Editing flat index 1 moves the output at `[1]` from `9` to `10`. Editing 0 changes `[0]` from `6` to `7`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_sum_example` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
