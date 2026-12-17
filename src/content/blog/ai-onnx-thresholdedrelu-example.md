---
title: "Why subtracting the threshold changes a ReLU output"
description: "When 1.2 becomes 2.2, should the output be 2.2 or 0.2? Compare both formulas and see how a nonzero count can conceal a value error."
pubDate: 2026-02-13
firstPublished: 2026-12-12
updatedDate: "2026-12-17"
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "把 1.2 提高到 2.2，保留整个 2.2 还是只保留 0.2？比较两段数组运算，找出只数非零元素时会漏掉的错误。"
---

A rewrite from `ThresholdedRelu(x, alpha=2)` to `Relu(x - 2)` can slip through a test that only counts nonzero values.

Increase the fixture’s 1.2 by one. ONNX keeps 2.2 while the subtraction leaves about 0.2. A downstream sum accumulates a separate error for each value that passes the threshold.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[5]` | `-1.5, 0, 1.2, 2` |

Explicit node attributes are `{"alpha": 2.0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_thresholdedrelu_example", 2)
```

## What changed in the output

```text
x[flat 2]: 1.2 -> 2.2
y: [5] -> [5]
changed = 1
first [2]: 0 -> 2.2
```

## Try a different input position

```python
probe("test_thresholdedrelu_example", 0)
```

```text
x[flat 0]: -1.5 -> -0.5
y: [5] -> [5]
changed = 0
```

## The same mask, two different sums

This separate six-element NumPy example includes two values above the threshold. The masks match but the sums differ by four. The five-element ONNX fixture above tests the actual operator.

```python
import numpy as np

x = np.array([-1.5, 0, 1.2, 2, 2.2, 4], dtype=np.float32)
keep = np.where(x > 2, x, 0)
shift = np.maximum(x - 2, 0)
np.testing.assert_array_equal(keep != 0, shift != 0)
np.testing.assert_allclose(keep - shift, [0, 0, 0, 0, 2, 2])
assert np.isclose(keep.sum() - shift.sum(), 4)
```

## Sources and further reading
- [ONNX ThresholdedRelu · opset 22](https://onnx.ai/onnx/operators/onnx__ThresholdedRelu.html#thresholdedrelu-22)
- [2025-05-12 · ONNX 1.18.0 · test_thresholdedrelu_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_thresholdedrelu_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 tutorial archive](/blog/month/2026-02/)
- [Test ONNX ThresholdedRelu at the exact float32 boundary](/blog/ai-onnx-thresholdedrelu/)

## Reflections

A matching mask tells me where the activations are. Their magnitudes tell me what reaches the next layer.

## A question to consider

Would max pooling over this array still give a difference of four?
