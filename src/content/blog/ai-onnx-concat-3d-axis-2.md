---
title: "Concat in ONNX — 3d axis 2"
description: "Trace Concat on fixture test_concat_3d_axis_2 at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-01-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察沿指定轴拼接。固定 test_concat_3d_axis_2 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-01-20. First published on 2026-12-12.

The concatenation axis determines where each source starts in the output. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `value0` | `float32` | `[2, 2, 2]` | `1, 2, 3, 4` |
| `value1` | `float32` | `[2, 2, 2]` | `9, 10, 11, 12` |

Explicit node attributes are `{"axis": 2}`.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_concat_3d_axis_2", 4)
```

## See which outputs respond

```text
value0[flat 4]: 5 -> 6
output: [2, 2, 4] -> [2, 2, 4]
changed = 1
first [1, 0, 0]: 5 -> 6
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_concat_3d_axis_2](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_concat_3d_axis_2)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Concat in ONNX — 3d axis 0](/blog/ai-onnx-concat-3d-axis-0/)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections
I would put the first checkpoint on `output` at `[1, 0, 0]`. It moves from `5` to `6`, with 1 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `value0` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
