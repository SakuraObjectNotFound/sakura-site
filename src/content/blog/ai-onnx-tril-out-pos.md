---
title: "Trilu in ONNX — out pos"
description: "Trace Trilu on fixture test_tril_out_pos at opset 14. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-04-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 14 号算子集中观察三角矩阵遮罩。固定 test_tril_out_pos 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The triangular mask can conceal a change to an entry outside its selected region.

At flat index 10 in `x`, change `7` to `8`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int64` | `[4, 5]` | `5, 0, 3, 3` |
| `k` | `int64` | `[]` | `6` |

Explicit node attributes are `{"upper": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tril_out_pos", 10)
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
probe("test_tril_out_pos", 0)
```

```text
x[flat 0]: 5 -> 6
y: [4, 5] -> [4, 5]
changed = 1
first [0, 0]: 5 -> 6
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_tril_out_pos](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tril_out_pos)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Trilu in ONNX — triu square](/blog/ai-onnx-triu-square/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Both `Trilu` runs report one change. Editing flat index 10 moves the output at `[2, 0]` from `7` to `8`. Editing 0 changes `[0, 0]` from `5` to `6`. A count alone would miss a misplaced value.

I would compare the first runs of `test_tril_out_pos` and [`test_tril_pos`](/blog/ai-onnx-tril-pos/). If you kept just the output shape and the change count, could you identify which fixture you ran?

## A question to consider

If the two results in `test_tril_out_pos` were swapped, what would a count-only test miss? How would you check both `[2, 0]` and `[0, 0]`?
