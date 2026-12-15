---
title: "Trilu in ONNX — a one-element change"
description: "Just one footprint at the output clears the tolerance. In test_tril (opset 14), flat index 10 of x goes from 7 to 8."
pubDate: 2026-09-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输出端只留下一枚超过容差的脚印。ONNX Trilu（opset 14，test_tril）中，x 展平后下标 10 处的值从 7 改为 8。"
---

The triangular mask can conceal a change to an entry outside its selected region.

At flat index 10 in `x`, change `7` to `8`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int64` | `[4, 5]` | `5, 0, 3, 3` |

Explicit node attributes are `{"upper": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tril", 10)
```

## What changed in the output

```text
x[flat 10]: 7 -> 8
y: [4, 5] -> [4, 5]
changed = 1
first [2, 0]: 7 -> 8
```

## Try a different input position

```python
probe("test_tril", 0)
```

```text
x[flat 0]: 5 -> 6
y: [4, 5] -> [4, 5]
changed = 1
first [0, 0]: 5 -> 6
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_tril](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tril)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Trilu in ONNX — pos](/blog/ai-onnx-tril-pos/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

Both `Trilu` runs report one change. Editing flat index 10 moves the output at `[2, 0]` from `7` to `8`. Editing 0 changes `[0, 0]` from `5` to `6`. A count alone would miss a misplaced value.

Compare the inputs here (`int64 [4, 5]`) with those in [`test_tril_out_pos`](/blog/ai-onnx-tril-out-pos/) (`int64 [4, 5], int64 []`). Map the flat offsets back to coordinates before comparing the two edits.

## A question to consider

If the two results in `test_tril` were swapped, what would a count-only test miss? How would you check both `[2, 0]` and `[0, 0]`?
