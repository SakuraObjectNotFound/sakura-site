---
title: "Hardmax in ONNX — one hot"
description: "Trace Hardmax on fixture test_hardmax_one_hot at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-11-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察最大项独热掩码。固定 test_hardmax_one_hot 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A score can move while the winning position keeps the same one-hot mask.

At flat index 2 in `x`, change `3` to `4`. 2 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 4]` | `3, 3, 3, 1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_hardmax_one_hot", 2)
```

## What changed in the output

```text
x[flat 2]: 3 -> 4
y: [1, 4] -> [1, 4]
changed = 2
first [0, 0]: 1 -> 0
```

## Try a different input position

```python
probe("test_hardmax_one_hot", 0)
```

```text
x[flat 0]: 3 -> 4
y: [1, 4] -> [1, 4]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_hardmax_one_hot](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_hardmax_one_hot)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Hardmax in ONNX — axis 0](/blog/ai-onnx-hardmax-axis-0/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Each run starts from the original `Hardmax` fixture. Perturbing `x` at flat index 2 (`3` to `4`) changes 2 entries in `y`, compared with 0 at index 0 (`3` to `4`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_hardmax_one_hot`, use the same starting value at indices 2 and 0 and repeat both runs. Would the counts follow the values or the positions?
