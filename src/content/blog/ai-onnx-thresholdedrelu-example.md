---
title: "ONNX ThresholdedRelu · What happens when 1.2 becomes 2.2?"
description: "The threshold is 2. An input of 1.2 produces zero. An input of 2.2 passes through at its full value."
pubDate: 2026-02-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "阈值设为 2。输入 1.2 时输出为 0，输入 2.2 时算子保留完整的 2.2。"
---

The operator tests each element separately. It returns `x` when `x > 2` and zero otherwise. Try `1.9`, `2` and `2.1` on paper. The outputs are `0`, `0` and `2.1`. The middle case catches an implementation that treats equality as a pass.

At flat index 2 in `x`, change `1.2` to `2.2`. One value changes in `y`.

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

## Sources and further reading
- [ONNX ThresholdedRelu · opset 22](https://onnx.ai/onnx/operators/onnx__ThresholdedRelu.html#thresholdedrelu-22)
- [2025-05-12 · ONNX 1.18.0 · test_thresholdedrelu_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_thresholdedrelu_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

It is easy to return only the excess above the threshold. The expression `max(x - 2, 0)` passes the check at 1.2, then returns just 0.2 for 2.2. Alongside the change count, test that the output retains the full value of 2.2.

## A question to consider

One implementation uses an inclusive comparison. Another subtracts the threshold. Which two inputs would distinguish the errors?
