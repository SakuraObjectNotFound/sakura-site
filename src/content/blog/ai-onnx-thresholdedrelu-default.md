---
title: "Detect an omitted alpha in an ONNX ThresholdedRelu export"
description: "Run identical inputs through a node with no alpha and nodes with explicit values of 1 and 2. Choose a value between the thresholds to expose a lost attribute."
pubDate: 2026-12-12
firstPublished: 2026-12-12
updatedDate: "2026-12-17"
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "固定同一批输入，对比省略 alpha、显式设为 1 和设为 2 的模型。选择落在两个阈值之间的数，定位导出时丢失的属性。"
---

An exported model keeps more positive values than the one trained with `alpha=2`. Feed the isolated node 0.5, 1.5 and 2.5. If export dropped the attribute, the default of one lets the middle value through.

The fixture supplies another diagnostic value. Incrementing the element at offset 30 produces roughly 1.155. It survives the default threshold and would vanish with a threshold of two.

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

## Use the outer values as controls

All three nodes zero out 0.5 and retain 2.5. If either control fails, check preprocessing and node selection. The middle value distinguishes these two candidate thresholds. Inspect the attribute list to establish whether export actually omitted one.

```python
import numpy as np
from onnx import helper
from onnx.reference import ReferenceEvaluator

def run(**attrs):
    node = helper.make_node("ThresholdedRelu", ["v"], ["out"], **attrs)
    values = np.array([0.5, 1.5, 2.5], dtype=np.float32)
    return ReferenceEvaluator(node).run(None, {"v": values})[0]

np.testing.assert_array_equal(run(), run(alpha=1.0))
assert run().tolist() == [0.0, 1.5, 2.5]
assert run(alpha=2.0).tolist() == [0.0, 0.0, 2.5]
```

## Sources and further reading
- [ONNX ThresholdedRelu · opset 22](https://onnx.ai/onnx/operators/onnx__ThresholdedRelu.html#thresholdedrelu-22)
- [2025-05-12 · ONNX 1.18.0 · test_thresholdedrelu_default](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_thresholdedrelu_default)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-12 tutorial archive](/blog/month/2026-12/)
- [Test ONNX ThresholdedRelu at the exact float32 boundary](/blog/ai-onnx-thresholdedrelu/)

## Reflections

A node with an explicit one and a node with no attribute can behave identically. Inspecting the export answers a question that a numerical test leaves open.

## A question to consider

Which two inputs would give distinct output pairs for thresholds of 1.0, 1.5 and 2.0?
