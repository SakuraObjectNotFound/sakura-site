---
title: "Pow in ONNX — types float32 int32"
description: "Trace Pow on fixture test_pow_types_float32_int32 at opset 15. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-02-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 15 号算子集中观察指数幂。固定 test_pow_types_float32_int32 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-02-02. First published on 2026-12-12.

The sign and magnitude of the base matter when the exponent is fixed. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3]` | `1, 2, 3` |
| `y` | `int32` | `[3]` | `4, 5, 6` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_pow_types_float32_int32", 1)
```

## See which outputs respond

```text
x[flat 1]: 2 -> 3
z: [3] -> [3]
changed = 1
first [1]: 32 -> 243
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_pow_types_float32_int32](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_pow_types_float32_int32)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Pow in ONNX — types int32 int32](/blog/ai-onnx-pow-types-int32-int32/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections
I would put the first checkpoint on `z` at `[1]`. It moves from `32` to `243`, with 1 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
