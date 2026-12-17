---
title: "Trace a flattened ONNX row back to its image and channel"
description: "Recover image, channel and pixel coordinates from a six-row feature matrix. An off-centre value exposes a width and height mix-up that the first column hides."
pubDate: 2026-12-06
firstPublished: 2026-12-12
updatedDate: "2026-12-17"
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "从六行二十列的特征表找回图像、通道和像素坐标。用 divmod 反算位置，并用不在行首的元素检查宽和高有没有写反。"
---

The log gives a single matrix coordinate, `[3, 7]`. The batch contained two images with three channels each. Which pixel should you inspect?

Assume NCHW order. At `axis=2` the image and channel form a row, and the spatial dimensions form a column. Each image takes three rows and each channel holds four lines of five pixels. The fixture probes offset 60 at `[3, 0]`. Move seven places into that row to test the inverse mapping.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

Explicit node attributes are `{"axis": 2}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_flatten_axis2", 60)
```

## What changed in the output

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [6, 20] -> [6, 20]
changed = 1
first [3, 0]: 0.1589696 -> 1.15897
```

## Try a different input position

```python
probe("test_flatten_axis2", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [6, 20] -> [6, 20]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

## Recover four coordinates with two divisions

Divide the row by the channel count and the column by image width. Using height instead gives `divmod(7, 4) == (1, 3)`, still a legal pixel. Checking the final pixel exposes the mistake.

```python
def locate(row, col):
    n, c = divmod(row, 3)
    h, w = divmod(col, 5)
    return n, c, h, w

assert locate(3, 7) == (1, 0, 1, 2)
assert locate(5, 19) == (1, 2, 3, 4)
```

## Sources and further reading
- [ONNX Flatten · opset 23](https://onnx.ai/onnx/operators/onnx__Flatten.html#flatten-23)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_axis2](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_axis2)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-12 tutorial archive](/blog/month/2026-12/)
- [What a row sum measures after ONNX Flatten with axis 3](/blog/ai-onnx-flatten-axis3/)

## Reflections

Any positive divisor works at column zero. A rectangular example gives width and height different jobs in the test.

## A question to consider

In NHWC order, what part of an image does one row represent after the first two dimensions are combined?
