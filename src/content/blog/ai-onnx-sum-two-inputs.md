---
title: "Sum in ONNX — two inputs"
description: "A round of spot the difference with exactly one output value to circle. Hold the other inputs fixed in test_sum_two_inputs (opset 13) while flat index 1 of data_0 goes from 0 to 1."
pubDate: 2026-05-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在输出里玩找不同，这局只需圈一处。在 ONNX Sum 的 test_sum_two_inputs 样例里，data_0 展平后下标 1 处的值从 0 改为 1，其余输入不动。"
---

An input change contributes at matching positions in the addition.

At flat index 1 in `data_0`, change `0` to `1`. One value changes in `result`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data_0` | `float32` | `[3]` | `3, 0, 2` |
| `data_1` | `float32` | `[3]` | `1, 3, 4` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_sum_two_inputs", 1)
```

## What changed in the output

```text
data_0[flat 1]: 0 -> 1
result: [3] -> [3]
changed = 1
first [1]: 3 -> 4
```

## Try a different input position

```python
probe("test_sum_two_inputs", 0)
```

```text
data_0[flat 0]: 3 -> 4
result: [3] -> [3]
changed = 1
first [0]: 4 -> 5
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_sum_two_inputs](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sum_two_inputs)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Both `Sum` runs report one change. Editing flat index 1 moves the output at `[1]` from `3` to `4`. Editing 0 changes `[0]` from `4` to `5`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_sum_two_inputs` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
