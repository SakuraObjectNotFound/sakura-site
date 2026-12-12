---
title: "Celu in ONNX — a one-element change"
description: "Trace Celu on fixture test_celu at opset 12. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-07-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 12 号算子集中观察CELU 激活。固定 test_celu 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The negative branch uses an exponential controlled by alpha. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 13 in `X`, change `0.01665257` to `1.016653`. One value changes in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[3, 3, 3, 1]` | `0.8439683, 0.5665144, 0.05836735, 0.02916367` |

Explicit node attributes are `{"alpha": 2.0}`.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_celu", 13)
```

## What changed in the output

```text
X[flat 13]: 0.01665257 -> 1.016653
Y: [3, 3, 3, 1] -> [3, 3, 3, 1]
changed = 1
first [1, 1, 1, 0]: 0.01665257 -> 1.016653
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_celu](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_celu)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections
I would put the first checkpoint on `Y` at `[1, 1, 1, 0]`. It moves from `0.01665257` to `1.016653`, with just one value outside the tolerance. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `X` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
