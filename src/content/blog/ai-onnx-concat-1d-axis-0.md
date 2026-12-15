---
title: "Concat in ONNX — 1d axis 0"
description: "Who moved? Take attendance and just one output position answers. In test_concat_1d_axis_0 (opset 13), flat index 1 of value0 goes from 2 to 3."
pubDate: 2026-02-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "谁跟着变了？逐项点名，输出里只有一个位置应声。ONNX Concat（opset 13，test_concat_1d_axis_0）中，value0 展平后下标 1 处的值从 2 改为 3。"
---

The concatenation axis determines where each source starts in the output.

At flat index 1 in `value0`, change `2` to `3`. One value changes in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `value0` | `float32` | `[2]` | `1, 2` |
| `value1` | `float32` | `[2]` | `3, 4` |

Explicit node attributes are `{"axis": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_concat_1d_axis_0", 1)
```

## What changed in the output

```text
value0[flat 1]: 2 -> 3
output: [4] -> [4]
changed = 1
first [1]: 2 -> 3
```

## Try a different input position

```python
probe("test_concat_1d_axis_0", 0)
```

```text
value0[flat 0]: 1 -> 2
output: [4] -> [4]
changed = 1
first [0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_concat_1d_axis_0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_concat_1d_axis_0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Concat in ONNX — 3d axis 2](/blog/ai-onnx-concat-3d-axis-2/)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

Both `Concat` runs report one change. Editing flat index 1 moves the output at `[1]` from `2` to `3`. Editing 0 changes `[0]` from `1` to `2`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_concat_1d_axis_0` were swapped, what would a count-only test miss? How would you check both `[1]` and `[0]`?
