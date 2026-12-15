---
title: "Concat in ONNX — 2d axis 1"
description: "Hold the other inputs fixed in test_concat_2d_axis_1 (opset 13) while flat index 2 of value0 goes from 3 to 4. One pen, one circle. That covers every changed value in this output."
pubDate: 2026-03-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Concat 的 test_concat_2d_axis_1 样例里，value0 展平后下标 2 处的值从 3 改为 4，其余输入不动。对照表上只需要一支笔、一个圈，输出就这一处变了。"
---

The concatenation axis determines where each source starts in the output.

At flat index 2 in `value0`, change `3` to `4`. One value changes in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `value0` | `float32` | `[2, 2]` | `1, 2, 3, 4` |
| `value1` | `float32` | `[2, 2]` | `5, 6, 7, 8` |

Explicit node attributes are `{"axis": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_concat_2d_axis_1", 2)
```

## What changed in the output

```text
value0[flat 2]: 3 -> 4
output: [2, 4] -> [2, 4]
changed = 1
first [1, 0]: 3 -> 4
```

## Try a different input position

```python
probe("test_concat_2d_axis_1", 0)
```

```text
value0[flat 0]: 1 -> 2
output: [2, 4] -> [2, 4]
changed = 1
first [0, 0]: 1 -> 2
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_concat_2d_axis_1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_concat_2d_axis_1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Concat in ONNX — 1d axis 0](/blog/ai-onnx-concat-1d-axis-0/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Both `Concat` runs report one change. Editing flat index 2 moves the output at `[1, 0]` from `3` to `4`. Editing 0 changes `[0, 0]` from `1` to `2`. A count alone would miss a misplaced value.

Compare this run with [`test_concat_2d_axis_0`](/blog/ai-onnx-concat-2d-axis-0/). Start with `axis` (`1` here, `0` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

If the two results in `test_concat_2d_axis_1` were swapped, what would a count-only test miss? How would you check both `[1, 0]` and `[0, 0]`?
