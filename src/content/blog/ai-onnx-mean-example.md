---
title: "Mean in ONNX — a one-element change"
description: "Trace Mean on fixture test_mean_example at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-12-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察多张量逐点均值。固定 test_mean_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-12-03. First published on 2026-12-12.

The unchanged operands dilute the contribution of a single modified input. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `data_0` | `float32` | `[3]` | `3, 0, 2` |
| `data_1` | `float32` | `[3]` | `1, 3, 4` |
| `data_2` | `float32` | `[3]` | `2, 6, 6` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_mean_example", 1)
```

## See which outputs respond

```text
data_0[flat 1]: 0 -> 1
result: [3] -> [3]
changed = 1
first [1]: 3 -> 3.333333
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_mean_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_mean_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Mean in ONNX — one input](/blog/ai-onnx-mean-one-input/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections
I would put the first checkpoint on `result` at `[1]`. It moves from `3` to `3.333333`, with 1 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `data_0` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
