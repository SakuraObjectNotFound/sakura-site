---
title: "LpPool in ONNX — 2d dilations"
description: "Hold the other inputs fixed in test_lppool_2d_dilations (opset 22) while flat index 8 of x goes from 9 to 10. One edit in, exactly one changed value out. A coincidence?"
pubDate: 2026-06-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX LpPool 的 test_lppool_2d_dilations 样例里，x 展平后下标 8 处的值从 9 改为 10，其余输入不动。输入换了个数，输出也恰好只换了一个。巧合吗？"
---

The pooling region determines which windows include the changed value.

At flat index 8 in `x`, change `9` to `10`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 4, 4]` | `1, 2, 3, 4` |

Explicit node attributes are `{"dilations": [2, 2], "kernel_shape": [2, 2], "p": 2, "strides": [1, 1]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_lppool_2d_dilations", 8)
```

## What changed in the output

```text
x[flat 8]: 9 -> 10
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 1
first [0, 0, 0, 0]: 14.56022 -> 15.19868
```

## Try a different input position

```python
probe("test_lppool_2d_dilations", 0)
```

```text
x[flat 0]: 1 -> 2
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 1
first [0, 0, 0, 0]: 14.56022 -> 14.66288
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_lppool_2d_dilations](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_lppool_2d_dilations)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [LpPool in ONNX — 2d same lower](/blog/ai-onnx-lppool-2d-same-lower/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

Edits at flat indices 8 and 0 both reach `[0, 0, 0, 0]` in `y`. Its original value of `14.56022` becomes `15.19868` and `14.66288` in the separate runs. One output position can respond to more than one input.

## A question to consider

In `test_lppool_2d_dilations`, change both inputs together. Could you predict the change at `[0, 0, 0, 0]` by adding the two separate effects?
