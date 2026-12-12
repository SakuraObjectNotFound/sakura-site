---
title: "TopK in ONNX — smallest"
description: "Trace TopK on fixture test_top_k_smallest at opset 11. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-09-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 11 号算子集中观察选择前 K 项。固定 test_top_k_smallest 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Inspect the values and indices together, especially when scores tie.

At flat index 6 in `x`, change `6` to `7`. One value changes in `values`. All values in `indices` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4]` | `0, 1, 2, 3` |
| `k` | `int64` | `[1]` | `3` |

Explicit node attributes are `{"axis": 1, "largest": 0, "sorted": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_top_k_smallest", 6)
```

## What changed in the output

```text
x[flat 6]: 6 -> 7
values: [3, 3] -> [3, 3]
changed = 1
first [1, 2]: 6 -> 7
indices: [3, 3] -> [3, 3]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_top_k_smallest](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_top_k_smallest)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [TopK in ONNX — same values 2d](/blog/ai-onnx-top-k-same-values-2d/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections
I would put the first checkpoint on `values` at `[1, 2]`. It moves from `6` to `7`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
In `values`, 8 of 9 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
