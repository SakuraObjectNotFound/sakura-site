---
title: "GatherElements in ONNX — 1"
description: "Trace GatherElements on fixture test_gather_elements_1 at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察按元素索引。固定 test_gather_elements_1 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Each output follows a coordinate assembled from its index tensor and the selected axis. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 4 in `data`, change `5` to `6`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[3, 3]` | `1, 2, 3, 4` |
| `indices` | `int64` | `[2, 3]` | `1, 2, 0, 2` |

Explicit node attributes are `{"axis": 0}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gather_elements_1", 4)
```

## What changed in the output

```text
data[flat 4]: 5 -> 6
y: [2, 3] -> [2, 3]
changed = 0
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gather_elements_1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gather_elements_1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [GatherElements in ONNX — 0](/blog/ai-onnx-gather-elements-0/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
Changing `data` produced no difference above tolerance in `y`. I would move the probe or cross a value boundary before drawing a conclusion about sensitivity.

## A question to consider
Move the same change to another valid position in `data` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
