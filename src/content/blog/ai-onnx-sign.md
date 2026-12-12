---
title: "Sign in ONNX — a one-element change"
description: "Trace Sign on fixture test_sign at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-05-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察数值符号。固定 test_sign 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Only a crossing of zero can change the sign class of a finite input.

At flat index 5 in `x`, change `0` to `1`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[11]` | `-5, -4, -3, -2` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_sign", 5)
```

## What changed in the output

```text
x[flat 5]: 0 -> 1
y: [11] -> [11]
changed = 1
first [5]: 0 -> 1
```

## Try a different input position

```python
probe("test_sign", 0)
```

```text
x[flat 0]: -5 -> -4
y: [11] -> [11]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_sign](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sign)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Each run starts from the original `Sign` fixture. Perturbing `x` at flat index 5 (`0` to `1`) changes one entry in `y`, compared with 0 at index 0 (`-5` to `-4`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_sign`, use the same starting value at indices 5 and 0 and repeat both runs. Would the counts follow the values or the positions?
