---
title: "InstanceNormalization in ONNX — a one-element change"
description: "Trace InstanceNormalization on fixture test_instancenorm_example at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-12-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察实例归一化。固定 test_instancenorm_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

A changed value contributes to the statistics used for other values in its instance and channel.

At flat index 3 in `x`, change `2` to `3`. 3 values change in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 2, 1, 3]` | `-1, 0, 1, 2` |
| `s` | `float32` | `[2]` | `1, 1.5` |
| `bias` | `float32` | `[2]` | `0, 1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_instancenorm_example", 3)
```

## What changed in the output

```text
x[flat 3]: 2 -> 3
y: [1, 2, 1, 3] -> [1, 2, 1, 3]
changed = 3
first [0, 1, 0, 0]: -0.8371035 -> -0.06063616
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_instancenorm_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_instancenorm_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [InstanceNormalization in ONNX — epsilon](/blog/ai-onnx-instancenorm-epsilon/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections
I would put the first checkpoint on `y` at `[0, 1, 0, 0]`. It moves from `-0.8371035` to `-0.06063616`, with 3 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
In `y`, 3 of 6 positions stayed within tolerance. Compare one of those with a changed position. Which input indices could each depend on?
