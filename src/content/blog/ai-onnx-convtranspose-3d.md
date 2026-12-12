---
title: "ConvTranspose in ONNX — 3d"
description: "Trace ConvTranspose on fixture test_convtranspose_3d at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-03-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察转置卷积。固定 test_convtranspose_3d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-03-21. First published on 2026-12-12.

One input position distributes contributions across the output kernel footprint. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 3, 4, 5]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 2, 3, 3, 3]` | `1, 1, 1, 1` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_convtranspose_3d", 30)
```

## See which outputs respond

```text
X[flat 30]: 30 -> 31
Y: [1, 2, 5, 6, 7] -> [1, 2, 5, 6, 7]
changed = 54
first [0, 0, 1, 2, 0]: 90 -> 91
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_convtranspose_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_convtranspose_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ConvTranspose in ONNX — pad](/blog/ai-onnx-convtranspose-pad/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections
I would put the first checkpoint on `Y` at `[0, 0, 1, 2, 0]`. It moves from `90` to `91`, with 54 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `X` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
