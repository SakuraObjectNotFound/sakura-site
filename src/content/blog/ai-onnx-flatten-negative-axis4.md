---
title: "When does axis −4 mean the same as zero in ONNX Flatten?"
description: "On a rank-four tensor, −4 and zero split at the same place. Add a time dimension to expose the difference and test invalid axes before exporting."
pubDate: 2026-08-07
firstPublished: 2026-12-12
updatedDate: "2026-12-17"
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "四维输入里 -4 与 0 等价。加一层时间维后再跑一次，检查负轴的相对位置，并用非法输入验证轴范围。"
---

An extra time dimension makes two exports disagree. One specifies `-4`, the other `0`. Earlier tests used rank-four tensors.

For a negative axis the split is `rank + axis`. With four dimensions it lands at the left edge, so offset 60 stays in row zero. At rank five the split moves past the first dimension. Its length now determines the row count.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

Explicit node attributes are `{"axis": -4}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_flatten_negative_axis4", 60)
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
probe("test_flatten_negative_axis4", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [1, 120] -> [1, 120]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

## Keep both endpoints when normalising the axis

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

## Sources and further reading
- [ONNX Flatten · opset 23](https://onnx.ai/onnx/operators/onnx__Flatten.html#flatten-23)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_negative_axis4](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_negative_axis4)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-08 tutorial archive](/blog/month/2026-08/)
- [How to test the default axis in ONNX Flatten](/blog/ai-onnx-flatten-default-axis/)

## Reflections

Before replacing a negative axis with a constant, I want to know which ranks the service accepts. Rank four alone hides the difference.

## A question to consider

Why would a leading time dimension of length one hide the difference again?
