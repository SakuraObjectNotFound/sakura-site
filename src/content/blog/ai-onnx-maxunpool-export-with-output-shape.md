---
title: "MaxUnpool in ONNX — export with output shape"
description: "Trace MaxUnpool on fixture test_maxunpool_export_with_output_shape at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-09-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察按池化索引还原位置。固定 test_maxunpool_export_with_output_shape 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-09-09. First published on 2026-12-12.

Saved indices control where values reappear in the enlarged tensor. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `xT` | `float32` | `[1, 1, 2, 2]` | `5, 6, 7, 8` |
| `xI` | `int64` | `[1, 1, 2, 2]` | `5, 7, 13, 15` |
| `output_shape` | `int64` | `[4]` | `1, 1, 5, 5` |

Explicit node attributes are `{"kernel_shape": [2, 2], "strides": [2, 2]}`.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_maxunpool_export_with_output_shape", 2)
```

## See which outputs respond

```text
xT[flat 2]: 7 -> 8
y: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 1
first [0, 0, 3, 1]: 7 -> 8
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_maxunpool_export_with_output_shape](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_maxunpool_export_with_output_shape)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [MaxUnpool in ONNX — export without output shape](/blog/ai-onnx-maxunpool-export-without-output-shape/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections
I would put the first checkpoint on `y` at `[0, 0, 3, 1]`. It moves from `7` to `8`, with 1 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `xT` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
