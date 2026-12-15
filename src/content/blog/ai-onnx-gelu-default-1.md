---
title: "Gelu in ONNX — default 1"
description: "Roll call at the output. Exactly one value raises its hand. Hold the other inputs fixed in test_gelu_default_1 (opset 20) while flat index 1 of x goes from 0 to 1."
pubDate: 2026-10-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "满场输出，只有一处举手说数值变了。在 ONNX Gelu 的 test_gelu_default_1 样例里，x 展平后下标 1 处的值从 0 改为 1，其余输入不动。"
---

Near zero the gate and the input both affect the slope.

At flat index 1 in `x`, change `0` to `1`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-1, 0, 1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gelu_default_1", 1)
```

## What changed in the output

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 1
first [1]: 0 -> 0.8413447
```

## Try a different input position

```python
probe("test_gelu_default_1", 0)
```

```text
x[flat 0]: -1 -> 0
y: [3] -> [3]
changed = 1
first [0]: -0.1586553 -> 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gelu_default_1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gelu_default_1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Gelu in ONNX — tanh 2](/blog/ai-onnx-gelu-tanh-2/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

Both `Gelu` runs report one change. Editing flat index 1 moves the output at `[1]` from `0` to `0.8413447`. Editing 0 changes `[0]` from `-0.1586553` to `0`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_gelu_default_1` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
