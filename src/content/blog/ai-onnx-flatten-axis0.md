---
title: "Why ONNX Flatten can turn a batch of two into one row"
description: "Mark two images with different values and follow their boundary through Flatten. See how a single-image test can hide an axis error in an ONNX export."
pubDate: 2026-12-06
firstPublished: 2026-12-12
updatedDate: "2026-12-17"
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入有两张图，输出却只有一行。给两张图填上不同的标记值，检查 axis=0 在哪里合并了样本，复现只测单张图发现不了的错误。"
---

Two images enter the model but the classifier receives one feature row. Give each image a recognisable value, then inspect the seam between them.

Each image in `[2, 3, 4, 5]` occupies 60 positions. With `axis=0` the product to the left of the split is empty and equals one. All 120 values share a row. In the fixture below the second image begins at `[0, 60]`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

Explicit node attributes are `{"axis": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_flatten_axis0", 60)
```

## What changed in the output

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [1, 120] -> [1, 120]
changed = 1
first [0, 60]: 0.1589696 -> 1.15897
```

## Try a different input position

```python
probe("test_flatten_axis0", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [1, 120] -> [1, 120]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

## Mark the boundary with two colours

This NumPy check fills the images with 11 and 22. Adjacent columns of one row carry different markers, so a row-wise classifier sees a mixed sample. With `axis=1` the two markers start separate rows.

```python
import numpy as np

batch = np.repeat([11, 22], 60).reshape(2, 3, 4, 5)
flat = batch.reshape(1, -1)
assert flat[0, 59:61].tolist() == [11, 22]
assert batch.reshape(2, -1)[:, 0].tolist() == [11, 22]
```

## Sources and further reading
- [ONNX Flatten · opset 23](https://onnx.ai/onnx/operators/onnx__Flatten.html#flatten-23)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_axis0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_axis0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-12 tutorial archive](/blog/month/2026-12/)
- [Testing batch isolation after ONNX Flatten with axis 1](/blog/ai-onnx-flatten-axis1/)

## Reflections

Both settings give one row for a single image. A second image makes the mistake visible in the shape alone.

## A question to consider

If the second image is all zeros, what distinguishes a merged image from one discarded during preprocessing?
