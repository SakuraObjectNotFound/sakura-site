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

Archive date 2026-12-06. First published on 2026-12-12.

A changed value contributes to the statistics used for other values in its instance and channel. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 2, 1, 3]` | `-1, 0, 1, 2` |
| `s` | `float32` | `[2]` | `1, 1.5` |
| `bias` | `float32` | `[2]` | `0, 1` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_instancenorm_example", 3)
```

## See which outputs respond

```text
x[flat 3]: 2 -> 3
y: [1, 2, 1, 3] -> [1, 2, 1, 3]
changed = 3
first [0, 1, 0, 0]: -0.8371035 -> -0.06063616
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_instancenorm_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_instancenorm_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [InstanceNormalization in ONNX — epsilon](/blog/ai-onnx-instancenorm-epsilon/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections
I would put the first checkpoint on `y` at `[0, 1, 0, 0]`. It moves from `-0.8371035` to `-0.06063616`, with 3 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
