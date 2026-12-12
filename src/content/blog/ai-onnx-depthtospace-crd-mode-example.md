---
title: "DepthToSpace in ONNX — crd mode"
description: "Trace DepthToSpace on fixture test_depthtospace_crd_mode_example at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-11-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察通道转为空间位置。固定 test_depthtospace_crd_mode_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-11-08. First published on 2026-12-12.

Look for the changed value at a new spatial coordinate. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 8, 2, 3]` | `0, 1, 2, 3` |

Explicit node attributes are `{"blocksize": 2, "mode": "CRD"}`.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_depthtospace_crd_mode_example", 24)
```

## See which outputs respond

```text
x[flat 24]: 36 -> 37
y: [1, 2, 4, 6] -> [1, 2, 4, 6]
changed = 1
first [0, 1, 0, 0]: 36 -> 37
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_depthtospace_crd_mode_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_depthtospace_crd_mode_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [DepthToSpace in ONNX — a one-element change](/blog/ai-onnx-depthtospace-example/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections
I would put the first checkpoint on `y` at `[0, 1, 0, 0]`. It moves from `36` to `37`, with 1 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
