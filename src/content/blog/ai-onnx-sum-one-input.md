---
title: "Sum in ONNX — one input"
description: "Hold the other inputs fixed in test_sum_one_input (opset 13) while flat index 1 of data_0 goes from 0 to 1. Just one footprint at the output clears the tolerance."
pubDate: 2026-11-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Sum 的 test_sum_one_input 样例里，data_0 展平后下标 1 处的值从 0 改为 1，其余输入不动。输出端只留下一枚超过容差的脚印。"
---

An input change contributes at matching positions in the addition.

At flat index 1 in `data_0`, change `0` to `1`. One value changes in `result`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data_0` | `float32` | `[3]` | `3, 0, 2` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_sum_one_input", 1)
```

## What changed in the output

```text
data_0[flat 1]: 0 -> 1
result: [3] -> [3]
changed = 1
first [1]: 0 -> 1
```

## Try a different input position

```python
probe("test_sum_one_input", 0)
```

```text
data_0[flat 0]: 3 -> 4
result: [3] -> [3]
changed = 1
first [0]: 3 -> 4
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_sum_one_input](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sum_one_input)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Sum in ONNX — a one-element change](/blog/ai-onnx-sum-example/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Both `Sum` runs report one change. Editing flat index 1 moves the output at `[1]` from `0` to `1`. Editing 0 changes `[0]` from `3` to `4`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_sum_one_input` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
