---
title: "ScatterElements in ONNX — with duplicate indices"
description: "In test_scatter_elements_with_duplicate_indices (opset 18), flat index 2 of data goes from 3 to 4. One pen, one circle. That covers every changed value in this output."
pubDate: 2026-09-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX ScatterElements（opset 18，test_scatter_elements_with_duplicate_indices）中，data 展平后下标 2 处的值从 3 改为 4。对照表上只需要一支笔、一个圈，输出就这一处变了。"
---

The index tensor can overwrite a changed value in the base tensor.

At flat index 2 in `data`, change `3` to `4`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `float32` | `[1, 5]` | `1, 2, 3, 4` |
| `indices` | `int64` | `[1, 2]` | `1, 1` |
| `updates` | `float32` | `[1, 2]` | `1.1, 2.1` |

Explicit node attributes are `{"axis": 1, "reduction": "add"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_scatter_elements_with_duplicate_indices", 2)
```

## What changed in the output

```text
data[flat 2]: 3 -> 4
y: [1, 5] -> [1, 5]
changed = 1
first [0, 2]: 3 -> 4
```

## Try a different input position

```python
probe("test_scatter_elements_with_duplicate_indices", 0)
```

```text
data[flat 0]: 1 -> 2
y: [1, 5] -> [1, 5]
changed = 1
first [0, 0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_scatter_elements_with_duplicate_indices](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_scatter_elements_with_duplicate_indices)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ScatterElements in ONNX — with reduction max](/blog/ai-onnx-scatter-elements-with-reduction-max/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Both `ScatterElements` runs report one change. Editing flat index 2 moves the output at `[0, 2]` from `3` to `4`. Editing 0 changes `[0, 0]` from `1` to `2`. A count alone would miss a misplaced value.

Compare this run with [`test_scatter_elements_with_reduction_max`](/blog/ai-onnx-scatter-elements-with-reduction-max/). Start with `reduction` (`"add"` here, `"max"` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

If the two results in `test_scatter_elements_with_duplicate_indices` were swapped, what would a count-only test miss? How would you check both `[0, 2]` and `[0, 0]`?
