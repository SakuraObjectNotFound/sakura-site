---
title: "Resize in ONNX — downsample sizes cubic"
description: "Trace Resize on fixture test_resize_downsample_sizes_cubic at opset 19. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-08-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 19 号算子集中观察改变采样分辨率。固定 test_resize_downsample_sizes_cubic 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-08-13. First published on 2026-12-12.

Coordinate transformation and interpolation determine which outputs depend on one input pixel. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 4, 4]` | `1, 2, 3, 4` |
| `sizes` | `int64` | `[4]` | `1, 1, 3, 3` |

Explicit node attributes are `{"mode": "cubic"}`.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_resize_downsample_sizes_cubic", 8)
```

## See which outputs respond

```text
X[flat 8]: 9 -> 10
Y: [1, 1, 3, 3] -> [1, 1, 3, 3]
changed = 6
first [0, 0, 0, 0]: 1.630787 -> 1.615918
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_resize_downsample_sizes_cubic](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_resize_downsample_sizes_cubic)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Resize in ONNX — upsample scales nearest](/blog/ai-onnx-resize-upsample-scales-nearest/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections
I would put the first checkpoint on `Y` at `[0, 0, 0, 0]`. It moves from `1.630787` to `1.615918`, with 6 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `X` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
