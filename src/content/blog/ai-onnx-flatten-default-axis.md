---
title: "How to test the default axis in ONNX Flatten"
description: "The fixtures have 120 elements each but different leading dimensions. Hold the input fixed and compare an omitted axis with an explicit axis of one."
pubDate: 2026-08-08
firstPublished: 2026-12-12
updatedDate: "2026-12-17"
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "默认轴取 1，同样有 120 个数，为什么两份样本分别输出 5 × 24 和 2 × 60？固定输入排列，用 ONNX 参考实现验证省略属性的行为。"
---

One fixture produces five rows. A second fixture with `axis=1` produces only two. Before guessing the default, compare the inputs.

The default fixture uses `[5, 4, 3, 2]`. A row holds 24 values and `divmod(60, 24)` gives `(2, 12)`. The explicit fixture starts with `[2, 3, 4, 5]`. We can isolate the effect of the attribute by holding the data and its shape constant.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[5, 4, 3, 2]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_flatten_default_axis", 60)
```

## What changed in the output

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [5, 24] -> [5, 24]
changed = 1
first [2, 12]: 0.1589696 -> 1.15897
```

## Try a different input position

```python
probe("test_flatten_default_axis", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [5, 24] -> [5, 24]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

## Run three nodes on one input

Compare the full arrays first. Then set the axis to zero as a control. If the first dimension were one, this shape check could no longer distinguish the two settings.

```python
import numpy as np
from onnx import helper
from onnx.reference import ReferenceEvaluator

x = np.arange(120, dtype=np.float32).reshape(5, 4, 3, 2)
def run(**attrs):
    node = helper.make_node("Flatten", ["x"], ["y"], **attrs)
    return ReferenceEvaluator(node).run(None, {"x": x})[0]

np.testing.assert_array_equal(run(), run(axis=1))
assert run().shape == (5, 24)
assert run()[2, 12] == 60
assert run(axis=0).shape == (1, 120)
```

## Sources and further reading
- [ONNX Flatten · opset 23](https://onnx.ai/onnx/operators/onnx__Flatten.html#flatten-23)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_default_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_default_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-08 tutorial archive](/blog/month/2026-08/)
- [Why ONNX Flatten can turn a batch of two into one row](/blog/ai-onnx-flatten-axis0/)

## Reflections

The first dimension explained the whole discrepancy. I now put the input shape next to any result I plan to compare.

## A question to consider

If every dimension is one, what could the output shape tell you about the recorded axis?
