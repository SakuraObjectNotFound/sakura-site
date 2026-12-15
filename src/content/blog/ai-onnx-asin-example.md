---
title: "Asin in ONNX — a one-element change, input shape [3]"
description: "One edit, one changed output value. Do the indices match too? Hold the other inputs fixed in test_asin_example (opset 22) while flat index 1 of x goes from 0 to 1."
pubDate: 2026-12-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "改一个，动一个。可它们的下标也一样吗？在 ONNX Asin 的 test_asin_example 样例里，x 展平后下标 1 处的值从 0 改为 1，其余输入不动。"
---

For a real angle, the input must lie between minus one and one.

At flat index 1 in `x`, change `0` to `1`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-0.5, 0, 0.5` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_asin_example", 1)
```

## What changed in the output

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 1
first [1]: 0 -> 1.570796
```

## Try a different input position

```python
probe("test_asin_example", 0)
```

```text
x[flat 0]: -0.5 -> 0.5
y: [3] -> [3]
changed = 1
first [0]: -0.5235988 -> 0.5235988
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_asin_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_asin_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Asin in ONNX — a one-element change](/blog/ai-onnx-asin/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Both `Asin` runs report one change. Editing flat index 1 moves the output at `[1]` from `0` to `1.570796`. Editing 0 changes `[0]` from `-0.5235988` to `0.5235988`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_asin_example` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
