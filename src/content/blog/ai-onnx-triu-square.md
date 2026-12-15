---
title: "Trilu in ONNX — triu square"
description: "Hold the other inputs fixed in test_triu_square (opset 14) while flat index 9 of x goes from 4 to 5. One pen, one circle. That covers every changed value in this output."
pubDate: 2026-03-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX Trilu 的 test_triu_square 样例里，x 展平后下标 9 处的值从 4 改为 5，其余输入不动。对照表上只需要一支笔、一个圈，输出就这一处变了。"
---

The triangular mask can conceal a change to an entry outside its selected region.

At flat index 9 in `x`, change `4` to `5`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int64` | `[2, 3, 3]` | `5, 0, 3, 3` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_triu_square", 9)
```

## What changed in the output

```text
x[flat 9]: 4 -> 5
y: [2, 3, 3] -> [2, 3, 3]
changed = 1
first [1, 0, 0]: 4 -> 5
```

## Try a different input position

```python
probe("test_triu_square", 0)
```

```text
x[flat 0]: 5 -> 6
y: [2, 3, 3] -> [2, 3, 3]
changed = 1
first [0, 0, 0]: 5 -> 6
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_triu_square](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_triu_square)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Trilu in ONNX — square](/blog/ai-onnx-tril-square/)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

Both `Trilu` runs report one change. Editing flat index 9 moves the output at `[1, 0, 0]` from `4` to `5`. Editing 0 changes `[0, 0, 0]` from `5` to `6`. A count alone would miss a misplaced value.

Compare this run with [`test_tril_square`](/blog/ai-onnx-tril-square/). Start with `upper` (omitted here, `0` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

If the two results in `test_triu_square` were swapped, what would a count-only test miss? How would you check both `[1, 0, 0]` and `[0, 0, 0]`?
