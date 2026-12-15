---
title: "ONNX ThresholdedRelu · What changes when 0.1549474 crosses the default threshold?"
description: "This gatekeeper cares about height, not persistence. With the default threshold of 1, increasing the input from 0.1549474 to 1.154947 moves the output from 0 to 1.154947."
pubDate: 2026-12-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "这位守门员只看数值，来得勤也没用。阈值默认为 1。输入从 0.1549474 增至 1.154947，输出从 0 跳到 1.154947。"
---

The operator tests each element separately. It returns `x` when `x > 1` and zero otherwise. Try `0.9`, `1` and `1.1` on paper. The outputs are `0`, `0` and `1.1`. The middle case catches an implementation that treats equality as a pass.

At flat index 30 in `x`, change `0.1549474` to `1.154947`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Run the experiment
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

## Try a different input position

```python
probe("test_thresholdedrelu_default", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 1.764052 -> 2.764052
```

## Sources and further reading
- [ONNX ThresholdedRelu · opset 22](https://onnx.ai/onnx/operators/onnx__ThresholdedRelu.html#thresholdedrelu-22)
- [2025-05-12 · ONNX 1.18.0 · test_thresholdedrelu_default](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_thresholdedrelu_default)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ThresholdedRelu · Why does adding 1 leave the output at zero?](/blog/ai-onnx-thresholdedrelu/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

Both `ThresholdedRelu` runs report one change. Editing flat index 30 moves the output at `[1, 2, 0]` from `0` to `1.154947`. Editing 0 changes `[0, 0, 0]` from `1.764052` to `2.764052`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_thresholdedrelu_default` were swapped, what would a count-only test miss? How would you check both `[1, 2, 0]` and `[0, 0, 0]`?
