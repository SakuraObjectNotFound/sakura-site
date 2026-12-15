---
title: "Einsum in ONNX — sum"
description: "Overlay the two outputs. Only one spot lights up beyond tolerance. In test_einsum_sum (opset 12), flat index 6 of x goes from 0.9500884 to 1.950088."
pubDate: 2026-03-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "把两份输出叠起来，容差之外只亮一个点。ONNX Einsum（opset 12，test_einsum_sum）中，x 展平后下标 6 处的值从 0.9500884 改为 1.950088。"
---

Repeated and omitted index labels determine which axes are summed.

At flat index 6 in `x`, change `0.9500884` to `1.950088`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float64` | `[3, 4]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"equation": "ij->i"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_einsum_sum", 6)
```

## What changed in the output

```text
x[flat 6]: 0.9500884 -> 1.950088
y: [3] -> [3]
changed = 1
first [1]: 1.689011 -> 2.689011
```

## Try a different input position

```python
probe("test_einsum_sum", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3] -> [3]
changed = 1
first [0]: 5.383841 -> 6.383841
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_einsum_sum](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_einsum_sum)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Both `Einsum` runs report one change. Editing flat index 6 moves the output at `[1]` from `1.689011` to `2.689011`. Editing 0 changes `[0]` from `5.383841` to `6.383841`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_einsum_sum` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
