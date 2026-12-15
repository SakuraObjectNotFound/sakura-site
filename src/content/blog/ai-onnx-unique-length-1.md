---
title: "Unique in ONNX — length 1"
description: "Overlay the two outputs. Only one spot lights up beyond tolerance. Hold the other inputs fixed in test_unique_length_1 (opset 11) while flat index 0 of X goes from 0 to 1."
pubDate: 2026-06-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "把两份输出叠起来，容差之外只亮一个点。在 ONNX Unique 的 test_unique_length_1 样例里，X 展平后下标 0 处的值从 0 改为 1，其余输入不动。"
---

A value can alter the number of groups as well as inverse indices and counts.

At flat index 0 in `X`, change `0` to `1`. One value changes in `Y`. All values in `indices` stay within tolerance. All values in `inverse_indices` stay within tolerance. All values in `counts` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `int64` | `[1]` | `0` |

Explicit node attributes are `{"sorted": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_unique_length_1", 0)
```

## What changed in the output

```text
X[flat 0]: 0 -> 1
Y: [1] -> [1]
changed = 1
first [0]: 0 -> 1
indices: [1] -> [1]
changed = 0
inverse_indices: [1] -> [1]
changed = 0
counts: [1] -> [1]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_unique_length_1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_unique_length_1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Unique in ONNX — sorted with negative axis](/blog/ai-onnx-unique-sorted-with-negative-axis/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

I would put the first checkpoint on `Y` at `[0]`. It moves from `0` to `1`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider

In `test_unique_length_1`, replace the single input value while preserving its type and shape. Which output would you examine first?
