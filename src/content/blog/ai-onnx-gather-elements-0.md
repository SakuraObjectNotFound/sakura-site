---
title: "GatherElements in ONNX — 0"
description: "Trace GatherElements on fixture test_gather_elements_0 at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-01-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察按元素索引。固定 test_gather_elements_0 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-01-02. First published on 2026-12-12.

Each output follows a coordinate assembled from its index tensor and the selected axis. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[2, 2]` | `1, 2, 3, 4` |
| `indices` | `int64` | `[2, 2]` | `0, 0, 1, 0` |

Explicit node attributes are `{"axis": 1}`.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gather_elements_0", 2)
```

## See which outputs respond

```text
data[flat 2]: 3 -> 4
y: [2, 2] -> [2, 2]
changed = 1
first [1, 1]: 3 -> 4
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gather_elements_0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gather_elements_0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections
I would put the first checkpoint on `y` at `[1, 1]`. It moves from `3` to `4`, with 1 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `data` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
