---
title: "Trilu in ONNX — neg"
description: "A solo act at the output. Exactly one position changes. Hold the other inputs fixed in test_tril_neg (opset 14) while flat index 10 of x goes from 7 to 8."
pubDate: 2026-05-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输出端的独角戏，变动只落在一个位置。在 ONNX Trilu 的 test_tril_neg 样例里，x 展平后下标 10 处的值从 7 改为 8，其余输入不动。"
---

The triangular mask can conceal a change to an entry outside its selected region.

At flat index 10 in `x`, change `7` to `8`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int64` | `[4, 5]` | `5, 0, 3, 3` |
| `k` | `int64` | `[]` | `-1` |

Explicit node attributes are `{"upper": 0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tril_neg", 10)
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
probe("test_tril_neg", 0)
```

```text
x[flat 0]: 5 -> 6
y: [4, 5] -> [4, 5]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_tril_neg](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tril_neg)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Trilu in ONNX — out pos](/blog/ai-onnx-tril-out-pos/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Each run starts from the original `Trilu` fixture. Perturbing `x` at flat index 10 (`7` to `8`) changes one entry in `y`, compared with 0 at index 0 (`5` to `6`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_tril_neg`, use the same starting value at indices 10 and 0 and repeat both runs. Would the counts follow the values or the positions?
