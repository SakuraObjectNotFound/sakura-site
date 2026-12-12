---
title: "Split in ONNX — 2d uneven split opset18"
description: "Trace Split on fixture test_split_2d_uneven_split_opset18 at opset 18. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-11-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 18 号算子集中观察按轴拆分张量。固定 test_split_2d_uneven_split_opset18 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-11-27. First published on 2026-12-12.

The split boundaries identify the output that receives a particular input coordinate. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[2, 8]` | `1, 2, 3, 4` |

Explicit node attributes are `{"axis": 1, "num_outputs": 3}`.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_split_2d_uneven_split_opset18", 8)
```

## See which outputs respond

```text
input[flat 8]: 9 -> 10
output_1: [2, 3] -> [2, 3]
changed = 1
first [1, 0]: 9 -> 10
output_2: [2, 3] -> [2, 3]
changed = 0
output_3: [2, 2] -> [2, 2]
changed = 0
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_split_2d_uneven_split_opset18](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_split_2d_uneven_split_opset18)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Split in ONNX — equal parts 2d opset13](/blog/ai-onnx-split-equal-parts-2d-opset13/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections
I would put the first checkpoint on `output_1` at `[1, 0]`. It moves from `9` to `10`, with 1 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `input` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
