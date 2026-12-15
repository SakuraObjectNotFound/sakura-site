---
title: "Concat in ONNX — 3d axis 0"
description: "In test_concat_3d_axis_0 (opset 13), flat index 4 of value0 goes from 5 to 6. One changed output value is enough for a little index detective work."
pubDate: 2026-01-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX Concat（opset 13，test_concat_3d_axis_0）中，value0 展平后下标 4 处的值从 5 改为 6。只揪出一个变化的位置，也值得顺着下标走一遍。"
---

The concatenation axis determines where each source starts in the output.

At flat index 4 in `value0`, change `5` to `6`. One value changes in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `value0` | `float32` | `[2, 2, 2]` | `1, 2, 3, 4` |
| `value1` | `float32` | `[2, 2, 2]` | `9, 10, 11, 12` |

Explicit node attributes are `{"axis": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_concat_3d_axis_0", 4)
```

## What changed in the output

```text
value0[flat 4]: 5 -> 6
output: [4, 2, 2] -> [4, 2, 2]
changed = 1
first [1, 0, 0]: 5 -> 6
```

## Try a different input position

```python
probe("test_concat_3d_axis_0", 0)
```

```text
value0[flat 0]: 1 -> 2
output: [4, 2, 2] -> [4, 2, 2]
changed = 1
first [0, 0, 0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_concat_3d_axis_0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_concat_3d_axis_0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 tutorial archive](/blog/month/2026-01/)

## Reflections

Both `Concat` runs report one change. Editing flat index 4 moves the output at `[1, 0, 0]` from `5` to `6`. Editing 0 changes `[0, 0, 0]` from `1` to `2`. A count alone would miss a misplaced value.

Compare this run with [`test_concat_3d_axis_1`](/blog/ai-onnx-concat-3d-axis-1/). Start with `axis` (`0` here, `1` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

If the two results in `test_concat_3d_axis_0` were swapped, what would a count-only test miss? How would you check both `[1, 0, 0]` and `[0, 0, 0]`?
