---
title: "Min in ONNX — a one-element change"
description: "Trace Min on fixture test_min_example at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-09-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察逐元素最小值。固定 test_min_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Only inputs at or near the minimum can change the selected value.

At flat index 1 in `data_0`, change `2` to `3`. One value changes in `result`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data_0` | `float32` | `[3]` | `3, 2, 1` |
| `data_1` | `float32` | `[3]` | `1, 4, 4` |
| `data_2` | `float32` | `[3]` | `2, 5, 0` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_min_example", 1)
```

## What changed in the output

```text
data_0[flat 1]: 2 -> 3
result: [3] -> [3]
changed = 1
first [1]: 2 -> 3
```

## Try a different input position

```python
probe("test_min_example", 0)
```

```text
data_0[flat 0]: 3 -> 4
result: [3] -> [3]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_min_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_min_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Min in ONNX — int32](/blog/ai-onnx-min-int32/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Each run starts from the original `Min` fixture. Perturbing `data_0` at flat index 1 (`2` to `3`) changes one entry in `result`, compared with 0 at index 0 (`3` to `4`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare the inputs here (`float32 [3], float32 [3], float32 [3]`) with those in [`test_min_float32`](/blog/ai-onnx-min-float32/) (`float32 [3], float32 [3]`). Map the flat offsets back to coordinates before comparing the two edits.

## A question to consider

In `test_min_example`, use the same starting value at indices 1 and 0 and repeat both runs. Would the counts follow the values or the positions?
