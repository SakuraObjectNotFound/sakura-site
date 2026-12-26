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

Two rows of 60 numbers each, one row per image. Can we be sure that every number the classifier reads from row one belongs to the first image? Add one to the top-left value in the first channel of image two. If a number changes in the first row, the images have been mixed.

Read the input shape `[2, 3, 4, 5]` from left to right. There are two images (N), each with three channels (C), four rows high (H) and five columns wide (W). A channel holds 20 values and the first image takes up 60. Number them from 0 to 59. The value we changed comes next, at offset 60.

ONNX Flatten arranges the numbers in rows and columns. The `axis` specifies where to split the list of dimensions. For example, with `axis=2` the left side gives `2 × 3 = 6` rows and the right side gives `4 × 5 = 20` columns. An empty side counts as 1. Exactly three full rows precede the marker, putting it at `[3, 0]`. Row and column numbers in the table start at 0 too.

| axis | Output shape | Marker | Contents of a row |
|---|---|---|---|
| 0 or -4 | 1 × 120 | [0, 60] | Whole batch |
| 1 or omitted | 2 × 60 | [1, 0] | One image |
| 2 | 6 × 20 | [3, 0] | One channel |
| 3 | 24 × 5 | [12, 0] | One scanline |
| 4 | 120 × 1 | [60, 0] | One value |

Swap the image and channel dimensions, taking `[N,C,H,W]` to `[C,N,H,W]`. The first channel of image one is now followed immediately by the first channel of image two. Only 20 values precede the marker. Force the result back into two rows of 60 and the marker lands at `[0,20]`, in the first image’s row.

One marker checks just one position. We will follow offset 60, then go back to check offset 0. The last example changes the input shape, giving offset 60 a new address.

## Running the tests

Use Python 3.13. Download [onnx_lab.py](/labs/onnx_lab.py), open a terminal in its directory and run the installation command below. Choose one section and copy its Python blocks in order into `check.py` in the same directory. Run `python check.py`. To try only the second block, include `from onnx_lab import probe` at the top.

Each `probe` starts with the original input and adds one to a single value. Read `changed` for the number of output positions that changed. The pair after `first` gives the row and column of the first change. Passing assertions at the end produce no extra output.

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

The five examples from here through the negative axis share this shape and these first four values. Start with the node whose attribute is `{"axis": 0}`.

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

This node has `{"axis": 1}`. The first dimension supplies the row count and each row spans `3 × 4 × 5` values. Compare `first` here with the previous section. Both probes change offset 60. The row number moves from 0 to 1.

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

Keep `[N,C,H,W]` order and set `{"axis": 2}`. Each image occupies three rows, one per channel, with 20 columns per row. Find offset 60 at `[3, 0]`, then count seven places to the right to reach the logged position.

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

Python’s `divmod` returns a quotient and a remainder. Divide row 3 by the three channels to get `(1, 0)`, the first channel of the second image. Divide column 7 by width 5 to get `(1, 2)`, the second row and third column in that channel. Put them together for `[1, 0, 1, 2]`.

Using the height by mistake gives `divmod(7, 4) == (1, 3)`, still a legal position. Try the last column, 19. Dividing by 4 gives row 4, but the image only has rows 0 through 3.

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

The node specifies `{"axis": 3}`. Width 5 stands alone on the right. The left gives `2 × 3 × 4 = 24` scanlines. Offset 60 starts row 12.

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

Switch to consecutive integers from 0 through 119. Row 12 holds 60 through 64, which add up to 310. Include rows 13, 14 and 15 to reach 1,390 for the first channel of image two. Summing directly over height and width in the original array should give the same value, with six channel totals in all.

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

The node below specifies `{"axis": -4}`. Add the number of dimensions to a negative axis. With four dimensions, `4 + (−4) = 0` puts everything in one row. Prepend a time dimension of length 7. The split becomes `5 + (−4) = 1`, giving seven rows. The export that specifies `axis=0` still gives one row.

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

Check the node and input order in `test_flatten_default_axis` at the end of the article. The attribute list is empty. With the same five-image input, compare an omitted `axis`, an explicit 1 and an explicit 0.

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
