---
title: "Six ONNX Flatten tests that follow one pixel through a batch"
description: "Follow offset 60 across positive, negative and default axes. See how a transpose can mix images while preserving the output shape."
pubDate: 2026-08-09
firstPublished: 2026-12-12
updatedDate: "2026-12-26"
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "把同一批图排成两行，仍有可能串样本。沿着偏移量 60 比较不同轴、负轴和默认值，反查异常坐标。"
---

Each image holds 60 numbers. A transpose can mix two images in a later reshape while preserving the total of 120. Add one to the first value in the first channel of the second image and follow it through the graph. A misplaced marker exposes an error. A correctly placed one checks only that position.

Start with `[2, 3, 4, 5]` in batch, channel, height, width order. Flatten splits the dimension list at `axis` and multiplies the dimensions on each side. An empty product is 1. Here is where offset 60 lands, using zero-based coordinates.

| axis | Output shape | Marker | Contents of a row |
|---|---|---|---|
| 0 or -4 | 1 × 120 | [0, 60] | Whole batch |
| 1 or omitted | 2 × 60 | [1, 0] | One image |
| 2 | 6 × 20 | [3, 0] | One channel |
| 3 | 24 × 5 | [12, 0] | One scanline |
| 4 | 120 × 1 | [60, 0] | One value |

For a concrete failure, transpose `[N,C,H,W]` to `[C,N,H,W]`, flatten in that new order and reshape into two rows of 60. Only the first channel of the first image now precedes the marker, a total of 20 values. The marker lands at `[0,20]` instead of `[1,0]` even though the final shape is identical.

The final fixture uses a different input shape and omits the axis. Work out a fresh row for it before reading the output.

## Running the tests

Save [onnx_lab.py](/labs/onnx_lab.py) in your working directory and install the dependencies below. Use Python 3.13. Run the installation command in a terminal. Save the Python blocks from one section in order in `check.py` alongside the helper, then run `python check.py`. To try just the second block, include `from onnx_lab import probe` at the top. A probe adds one to a single input value. The `first` field locates the first output that changed.

```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

<a id="case-ai-onnx-flatten-axis0"></a>

## Why ONNX Flatten can turn a batch of two into one row

Two images enter the model but the classifier receives one feature row. Give each image a recognisable value, then inspect the seam between them.

Each image in `[2, 3, 4, 5]` occupies 60 positions. With `axis=0` the product to the left of the split is empty and equals one. All 120 values share a row. In the fixture below the second image begins at `[0, 60]`.

| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

Explicit node attributes are `{"axis": 0}`.

```python
from onnx_lab import probe

probe("test_flatten_axis0", 60)
```

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [1, 120] -> [1, 120]
changed = 1
first [0, 60]: 0.1589696 -> 1.15897
```

```python
probe("test_flatten_axis0", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [1, 120] -> [1, 120]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

### Mark the boundary with two colours

This NumPy check fills the images with 11 and 22. Adjacent columns of one row carry different markers, so a row-wise classifier sees a mixed sample. With `axis=1` the two markers start separate rows.

```python
import numpy as np

batch = np.repeat([11, 22], 60).reshape(2, 3, 4, 5)
flat = batch.reshape(1, -1)
assert flat[0, 59:61].tolist() == [11, 22]
assert batch.reshape(2, -1)[:, 0].tolist() == [11, 22]
```

<a id="case-ai-onnx-flatten-axis1"></a>

## Testing batch isolation after ONNX Flatten with axis 1

The exported graph produces `[2, 60]`. Each image should have a row of its own. Counting rows tells you little about which image supplied the features. Change just the top-left pixel of the second image.

With `axis=1`, the first dimension survives as the row count. Each row spans `3 × 4 × 5` values, so flat offset 60 starts row two.

| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

Explicit node attributes are `{"axis": 1}`.

```python
from onnx_lab import probe

probe("test_flatten_axis1", 60)
```

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [2, 60] -> [2, 60]
changed = 1
first [1, 0]: 0.1589696 -> 1.15897
```

```python
probe("test_flatten_axis1", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [2, 60] -> [2, 60]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

### Build a counterexample that passes the shape check

Start a separate experiment here. The earlier `probe` added 1 to one input to see which output position changed. Now start with an array of zeroes and write 7 only at the first position of the second image. Move the channels ahead of the batch and force the output into two rows. The marker 7 turns up at zero-based index [0, 20]. If a model mixes samples this way, inspect the preceding transpose and the preprocessing layout.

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

<a id="case-ai-onnx-flatten-axis2"></a>

## Trace a flattened ONNX row back to its image and channel

The log gives a single matrix coordinate, `[3, 7]`. The batch contained two images with three channels each. Which pixel should you inspect?

Assume NCHW order. At `axis=2` the image and channel form a row, and the spatial dimensions form a column. Each image takes three rows and each channel holds four lines of five pixels. The fixture probes offset 60 at `[3, 0]`. Move seven places into that row to test the inverse mapping.

| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

Explicit node attributes are `{"axis": 2}`.

```python
from onnx_lab import probe

probe("test_flatten_axis2", 60)
```

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [6, 20] -> [6, 20]
changed = 1
first [3, 0]: 0.1589696 -> 1.15897
```

```python
probe("test_flatten_axis2", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [6, 20] -> [6, 20]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

### Recover four coordinates with two divisions

Divide the row by the channel count and the column by image width. Using height instead gives `divmod(7, 4) == (1, 3)`, still a legal pixel. Checking the final pixel exposes the mistake.

```python
def locate(row, col):
    n, c = divmod(row, 3)
    h, w = divmod(col, 5)
    return n, c, h, w

assert locate(3, 7) == (1, 0, 1, 2)
assert locate(5, 19) == (1, 2, 3, 4)
```

<a id="case-ai-onnx-flatten-axis3"></a>

## What a row sum measures after ONNX Flatten with axis 3

A row sum returns 24 numbers when you expected one per channel. Check the matrix width just before the reduction. Five columns match the width of a scanline.

At `axis=3` there are `2 × 3 × 4` scanlines. Offset 60 starts row 12. Use consecutive integers to see how much that row contributes.

| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

Explicit node attributes are `{"axis": 3}`.

```python
from onnx_lab import probe

probe("test_flatten_axis3", 60)
```

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [24, 5] -> [24, 5]
changed = 1
first [12, 0]: 0.1589696 -> 1.15897
```

```python
probe("test_flatten_axis3", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [24, 5] -> [24, 5]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

### Reassemble a channel from four scanlines

Rows 12 through 15 cover the first channel of image two. To get six totals directly, reduce height and width on the original tensor. Both paths preserve the grand total while producing different numbers of individual results.

```python
import numpy as np

x = np.arange(120).reshape(2, 3, 4, 5)
lines = x.reshape(24, 5).sum(axis=1)
channels = x.sum(axis=(2, 3))
assert lines[12] == sum(range(60, 65)) == 310
assert lines[12:16].sum() == channels[1, 0] == 1390
```

<a id="case-ai-onnx-flatten-negative-axis4"></a>

## When does axis −4 mean the same as zero in ONNX Flatten?

An extra time dimension makes two exports disagree. One specifies `-4`, the other `0`. Earlier tests used rank-four tensors.

For a negative axis the split is `rank + axis`. With four dimensions it lands at the left edge, so offset 60 stays in row zero. At rank five the split moves past the first dimension. Its length now determines the row count.

| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

Explicit node attributes are `{"axis": -4}`.

```python
from onnx_lab import probe

probe("test_flatten_negative_axis4", 60)
```

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [1, 120] -> [1, 120]
changed = 1
first [0, 60]: 0.1589696 -> 1.15897
```

```python
probe("test_flatten_negative_axis4", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [1, 120] -> [1, 120]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

### Keep both endpoints when normalising the axis

Flatten allows a cut after the final dimension. A shortcut such as `axis % rank` maps the right endpoint 4 to zero and turns a column into a row. The function also rejects −5 for rank four, catching that error before export.

```python
from math import prod

def matrix(shape, axis):
    rank = len(shape)
    if not -rank <= axis <= rank:
        raise ValueError(axis)
    cut = rank + axis if axis < 0 else axis
    return prod(shape[:cut]), prod(shape[cut:])

assert matrix((2, 3, 4, 5), -4) == (1, 120)
assert matrix((7, 2, 3, 4, 5), -4) == (7, 120)
assert matrix((7, 2, 3, 4, 5), 0) == (1, 840)
assert matrix((2, 3, 4, 5), 4) == (120, 1)
```

<a id="case-ai-onnx-flatten-default-axis"></a>

## How to test the default axis in ONNX Flatten

One fixture produces five rows. A second fixture with `axis=1` produces only two. Before guessing the default, compare the inputs.

The default fixture uses `[5, 4, 3, 2]`. A row holds 24 values and `divmod(60, 24)` gives `(2, 12)`. The explicit fixture starts with `[2, 3, 4, 5]`. We can isolate the effect of the attribute by holding the data and its shape constant.

| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[5, 4, 3, 2]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

```python
from onnx_lab import probe

probe("test_flatten_default_axis", 60)
```

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [5, 24] -> [5, 24]
changed = 1
first [2, 12]: 0.1589696 -> 1.15897
```

```python
probe("test_flatten_default_axis", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [5, 24] -> [5, 24]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

### Run three nodes on one input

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

## Fixtures and operator specifications

- [ONNX Flatten · opset 23](https://onnx.ai/onnx/operators/onnx__Flatten.html#flatten-23)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_axis0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_axis0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_axis1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_axis1)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_axis2](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_axis2)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_axis3](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_axis3)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_negative_axis4](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_negative_axis4)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_default_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_default_axis)

## Reflections

Two images in, two rows out. Everyone seems to be in the right place until the 7 at offset 60 in the zero-filled array takes a seat at `[0, 20]`. Next time someone checks the shape, could they find that 7 for me too?

## A question to consider

Keep the zero-filled array and its 7. Put 8 and 9 at the start of the second and third channels of image one. Flatten to one row per image. If you swap just those two channels, will row numbers reveal the swap? Record the columns too, then compare the three markers with the example that mixes the images.
