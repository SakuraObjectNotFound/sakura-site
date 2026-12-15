---
title: "ONNX ThresholdedRelu · Why does adding 1 leave the output at zero?"
description: "One small step for the input. Enough to clear the bar? The threshold is 2. Both 0.1549474 and the new value 1.154947 fall below it. The output at that position stays at zero."
pubDate: 2026-08-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "加一是小事，能不能跨过那道线才有悬念。阈值设为 2。原值 0.1549474 和改后的 1.154947 都在阈值以下，所以这一处的输出始终是 0。"
---

The operator tests each element separately. It returns `x` when `x > 2` and zero otherwise. Try `1.9`, `2` and `2.1` on paper. The outputs are `0`, `0` and `2.1`. The middle case catches an implementation that treats equality as a pass.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. All values in `y` stay within tolerance.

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

## Sources and further reading
- [ONNX ThresholdedRelu · opset 22](https://onnx.ai/onnx/operators/onnx__ThresholdedRelu.html#thresholdedrelu-22)
- [2025-05-12 · ONNX 1.18.0 · test_thresholdedrelu](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_thresholdedrelu)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ThresholdedRelu · What happens when 1.2 becomes 2.2?](/blog/ai-onnx-thresholdedrelu-example/)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Each run starts from the original `ThresholdedRelu` fixture. Perturbing `x` at flat index 30 (`0.1549474` to `1.154947`) changes 0 entries in `y`, compared with 1 at index 0 (`1.764052` to `2.764052`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_thresholdedrelu`, use the same starting value at indices 30 and 0 and repeat both runs. Would the counts follow the values or the positions?
