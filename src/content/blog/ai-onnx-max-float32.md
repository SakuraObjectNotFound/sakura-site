---
title: "Max in ONNX — float32"
description: "We marked the input. No trace exceeds tolerance at the output. Hold the other inputs fixed in test_max_float32 (opset 13) while flat index 1 of data_0 goes from 2 to 3."
pubDate: 2026-01-31
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "给输入留个记号，输出端却找不到超出容差的痕迹。在 ONNX Max 的 test_max_float32 样例里，data_0 展平后下标 1 处的值从 2 改为 3，其余输入不动。"
---

Changing a losing operand can leave the winning value untouched.

At flat index 1 in `data_0`, change `2` to `3`. All values in `result` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data_0` | `float32` | `[3]` | `3, 2, 1` |
| `data_1` | `float32` | `[3]` | `1, 4, 4` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_max_float32", 1)
```

## What changed in the output

```text
data_0[flat 1]: 2 -> 3
result: [3] -> [3]
changed = 0
```

## Try a different input position

```python
probe("test_max_float32", 0)
```

```text
data_0[flat 0]: 3 -> 4
result: [3] -> [3]
changed = 1
first [0]: 3 -> 4
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_max_float32](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_max_float32)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

Each run starts from the original `Max` fixture. Perturbing `data_0` at flat index 1 (`2` to `3`) changes 0 entries in `result`, compared with 1 at index 0 (`3` to `4`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare the inputs here (`float32 [3], float32 [3]`) with those in [`test_max_int32`](/blog/ai-onnx-max-int32/) (`int32 [3], int32 [3]`). Map the flat offsets back to coordinates before comparing the two edits.

## A question to consider

In `test_max_float32`, use the same starting value at indices 1 and 0 and repeat both runs. Would the counts follow the values or the positions?
