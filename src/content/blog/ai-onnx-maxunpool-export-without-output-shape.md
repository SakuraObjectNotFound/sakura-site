---
title: "MaxUnpool in ONNX — export without output shape"
description: "Trace MaxUnpool on fixture test_maxunpool_export_without_output_shape at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-06-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察按池化索引还原位置。固定 test_maxunpool_export_without_output_shape 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Saved indices control where values reappear in the enlarged tensor.

At flat index 2 in `xT`, change `3` to `4`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `xT` | `float32` | `[1, 1, 2, 2]` | `1, 2, 3, 4` |
| `xI` | `int64` | `[1, 1, 2, 2]` | `5, 7, 13, 15` |

Explicit node attributes are `{"kernel_shape": [2, 2], "strides": [2, 2]}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_maxunpool_export_without_output_shape", 2)
```

## What changed in the output

```text
xT[flat 2]: 3 -> 4
y: [1, 1, 4, 4] -> [1, 1, 4, 4]
changed = 1
first [0, 0, 3, 1]: 3 -> 4
```

## Try a different input position

```python
probe("test_maxunpool_export_without_output_shape", 0)
```

```text
xT[flat 0]: 1 -> 2
y: [1, 1, 4, 4] -> [1, 1, 4, 4]
changed = 1
first [0, 0, 1, 1]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_maxunpool_export_without_output_shape](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_maxunpool_export_without_output_shape)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

Both `MaxUnpool` runs report one change. Editing flat index 2 moves the output at `[0, 0, 3, 1]` from `3` to `4`. Editing 0 changes `[0, 0, 1, 1]` from `1` to `2`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_maxunpool_export_without_output_shape` were swapped, what would a count-only test miss? How would you check both `[0, 0, 3, 1]` and `[0, 0, 1, 1]`?
