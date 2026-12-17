---
title: "Test ONNX ThresholdedRelu at the exact float32 boundary"
description: "Probe the nearest float32 neighbours of 2. Check the strict comparison in ONNX and find out why adding one can leave every output unchanged."
pubDate: 2026-08-01
firstPublished: 2026-12-12
updatedDate: "2026-12-17"
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "用 nextafter 找到 2 两侧最近的 float32 值，实测严格大于的判定，再看为什么输入加一有时不改变任何输出。"
---

At a threshold of 2, an input of exactly 2 must yield zero. Testing 1.9 and 2.1 alone lets an implementation using `>=` pass. The missing counterexample sits between them.

The first probe moves from 0.1549474 to 1.154947, both below the threshold. The second goes from 1.764052 to 2.764052 and passes the entire new value. Neither probes equality.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

Explicit node attributes are `{"alpha": 2.0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_thresholdedrelu", 30)
```

## What changed in the output

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## Try a different input position

```python
probe("test_thresholdedrelu", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 0 -> 2.764052
```

## Test adjacent representable values

`nextafter` gives the next representable value in a chosen direction. Logs rounded to two decimals show 2.00 for every input, yet only the right neighbour survives. Keep the original precision and check the output array directly.

```python
import numpy as np
from onnx import helper
from onnx.reference import ReferenceEvaluator

t = np.float32(2)
lo = np.nextafter(t, np.float32(0))
hi = np.nextafter(t, np.float32(3))
x = np.array([lo, t, hi], dtype=np.float32)
node = helper.make_node("ThresholdedRelu", ["x"], ["y"], alpha=2.0)
y = ReferenceEvaluator(node).run(None, {"x": x})[0]
np.testing.assert_array_equal(y, np.array([0, 0, hi], dtype=x.dtype))
```

## Sources and further reading
- [ONNX ThresholdedRelu · opset 22](https://onnx.ai/onnx/operators/onnx__ThresholdedRelu.html#thresholdedrelu-22)
- [2025-05-12 · ONNX 1.18.0 · test_thresholdedrelu](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_thresholdedrelu)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-08 tutorial archive](/blog/month/2026-08/)
- [Why subtracting the threshold changes a ReLU output](/blog/ai-onnx-thresholdedrelu-example/)

## Reflections

Three identical printed numbers can come from different inputs. I check the display precision before investigating the comparison.

## A question to consider

Would the last value survive if preprocessing rounded all three inputs to two decimal places?
