---
title: "GlobalMaxPool in ONNX — a one-element change"
description: "Trace GlobalMaxPool on fixture test_globalmaxpool at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-04-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察全局最大池化。固定 test_globalmaxpool 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-04-10. First published on 2026-12-12.

A changed non-winning input can leave the pooled maximum unchanged. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 5, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_globalmaxpool", 37)
```

## See which outputs respond

```text
x[flat 37]: 1.20238 -> 2.20238
y: [1, 3, 1, 1] -> [1, 3, 1, 1]
changed = 1
first [0, 1, 0, 0]: 1.950775 -> 2.20238
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_globalmaxpool](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_globalmaxpool)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [GlobalMaxPool in ONNX — precomputed](/blog/ai-onnx-globalmaxpool-precomputed/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections
I would put the first checkpoint on `y` at `[0, 1, 0, 0]`. It moves from `1.950775` to `2.20238`, with 1 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
