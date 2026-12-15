---
title: "BitwiseAnd in ONNX — i16 3d"
description: "We have a witness to the edit, but no output difference beyond tolerance. Hold the other inputs fixed in test_bitwise_and_i16_3d (opset 18) while flat index 30 of x goes from 16946 to 16947."
pubDate: 2026-01-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "改动有凭有据，输出却没露出超过容差的破绽。在 ONNX BitwiseAnd 的 test_bitwise_and_i16_3d 样例里，x 展平后下标 30 处的值从 16946 改为 16947，其余输入不动。"
---

A cleared bit in the mask suppresses that bit in the result.

At flat index 30 in `x`, change `16946` to `16947`. All values in `bitwiseand` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int16` | `[3, 4, 5]` | `29733, 235, -20596, -27576` |
| `y` | `int16` | `[3, 4, 5]` | `29733, 235, -20596, -27576` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_bitwise_and_i16_3d", 30)
```

## What changed in the output

```text
x[flat 30]: 16946 -> 16947
bitwiseand: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Try a different input position

```python
probe("test_bitwise_and_i16_3d", 0)
```

```text
x[flat 0]: 29733 -> 29734
bitwiseand: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 29733 -> 29732
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_bitwise_and_i16_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_bitwise_and_i16_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

Each run starts from the original `BitwiseAnd` fixture. Perturbing `x` at flat index 30 (`16946` to `16947`) changes 0 entries in `bitwiseand`, compared with 1 at index 0 (`29733` to `29734`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_bitwise_and_i16_3d`, use the same starting value at indices 30 and 0 and repeat both runs. Would the counts follow the values or the positions?
