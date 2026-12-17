---
title: "Testing batch isolation after ONNX Flatten with axis 1"
description: "Change just one image and check that the other feature row stays intact. A transpose shows why a shape assertion alone can pass with mixed samples."
pubDate: 2026-08-09
firstPublished: 2026-12-12
updatedDate: "2026-12-17"
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "用一对样本检查特征矩阵的行与原图是否一一对应。只改第二张图，验证第一行不变，再看转置怎样让形状正确的测试漏报。"
---

The exported graph produces `[2, 60]`. Each image should have a row of its own. Counting rows tells you little about which image supplied the features. Change just the top-left pixel of the second image.

With `axis=1`, the first dimension survives as the row count. Each row spans `3 × 4 × 5` values, so flat offset 60 starts row two.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

Explicit node attributes are `{"axis": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_flatten_axis1", 60)
```

## What changed in the output

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [2, 60] -> [2, 60]
changed = 1
first [1, 0]: 0.1589696 -> 1.15897
```

## Try a different input position

```python
probe("test_flatten_axis1", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [2, 60] -> [2, 60]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

## Build a counterexample that passes the shape check

Move the channels ahead of the batch and force the output into two rows. The marker 7 turns up at column 20 of row zero. If a model mixes samples this way, inspect the preceding transpose and the preprocessing layout.

```python
import numpy as np

x = np.zeros((2, 3, 4, 5))
x[1, 0, 0, 0] = 7
right = x.reshape(2, -1)
wrong = x.transpose(1, 0, 2, 3).reshape(2, -1)
assert right.shape == wrong.shape == (2, 60)
assert np.argwhere(right).tolist() == [[1, 0]]
assert np.argwhere(wrong).tolist() == [[0, 20]]
```

## Sources and further reading
- [ONNX Flatten · opset 23](https://onnx.ai/onnx/operators/onnx__Flatten.html#flatten-23)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_axis1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_axis1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-08 tutorial archive](/blog/month/2026-08/)
- [Trace a flattened ONNX row back to its image and channel](/blog/ai-onnx-flatten-axis2/)

## Reflections

A single nonzero pixel distinguishes these matrices. Logging its coordinates saves me from scanning every feature.

## A question to consider

Would this test catch two channels swapped within each image? Where would you put another marker?
