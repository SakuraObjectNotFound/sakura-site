---
title: "STFT in ONNX — with window"
description: "Trace STFT on fixture test_stft_with_window at opset 17. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 17 号算子集中观察短时傅里叶变换。固定 test_stft_with_window 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Overlapping frames can carry one sample into several spectral bins. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 64 in `signal`, change `64` to `65`. 9 values change in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `signal` | `float32` | `[1, 128, 1]` | `0, 1, 2, 3` |
| `frame_step` | `int64` | `[]` | `8` |
| `window` | `float32` | `[16]` | `1, 0.9619398, 0.8535534, 0.6913418` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_stft_with_window", 64)
```

## What changed in the output

```text
signal[flat 64]: 64 -> 65
output: [1, 15, 9, 2] -> [1, 15, 9, 2]
changed = 9
first [0, 8, 0, 0]: 568.0001 -> 569.0001
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_stft_with_window](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_stft_with_window)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [STFT in ONNX — a one-element change](/blog/ai-onnx-stft/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
I would put the first checkpoint on `output` at `[0, 8, 0, 0]`. It moves from `568.0001` to `569.0001`, with 9 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `signal` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
