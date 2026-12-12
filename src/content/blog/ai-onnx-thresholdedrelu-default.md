---
title: "ONNX ThresholdedRelu · What changes when 0.1549474 crosses the default threshold?"
description: "With the default threshold of 1, increasing the input from 0.1549474 to 1.154947 moves the output from 0 to 1.154947."
pubDate: 2026-12-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "阈值默认为 1。输入从 0.1549474 增至 1.154947，输出从 0 跳到 1.154947。"
---

The operator tests each element separately. It returns `x` when `x > 1` and zero otherwise. Try `0.9`, `1` and `1.1` on paper. The outputs are `0`, `0` and `1.1`. The middle case catches an implementation that treats equality as a pass.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_thresholdedrelu_default", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0 -> 1.154947
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [ONNX ThresholdedRelu · opset 22](https://onnx.ai/onnx/operators/onnx__ThresholdedRelu.html#thresholdedrelu-22)
- [2025-05-12 · ONNX 1.18.0 · test_thresholdedrelu_default](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_thresholdedrelu_default)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ThresholdedRelu · Why does adding 1 leave the output at zero?](/blog/ai-onnx-thresholdedrelu/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

A count of changed values can hide an incorrect implementation. I would include a separate test at exactly 1, then check that the entire input value survives above the threshold.

## A question to consider

If the comparison changes from `>` to `>=`, which of the three opening examples changes? Would the one-element experiment catch the edit?
