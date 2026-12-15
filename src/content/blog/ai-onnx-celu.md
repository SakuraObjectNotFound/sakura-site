---
title: "Celu in ONNX — a one-element change"
description: "Just one footprint at the output clears the tolerance. Hold the other inputs fixed in test_celu (opset 12) while flat index 13 of X goes from 0.01665257 to 1.016653."
pubDate: 2026-07-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输出端只留下一枚超过容差的脚印。在 ONNX Celu 的 test_celu 样例里，X 展平后下标 13 处的值从 0.01665257 改为 1.016653，其余输入不动。"
---

The negative branch uses an exponential controlled by alpha.

At flat index 13 in `X`, change `0.01665257` to `1.016653`. One value changes in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `X` | `float32` | `[3, 3, 3, 1]` | `0.8439683, 0.5665144, 0.05836735, 0.02916367` |

Explicit node attributes are `{"alpha": 2.0}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_celu", 13)
```

## What changed in the output

```text
X[flat 13]: 0.01665257 -> 1.016653
Y: [3, 3, 3, 1] -> [3, 3, 3, 1]
changed = 1
first [1, 1, 1, 0]: 0.01665257 -> 1.016653
```

## Try a different input position

```python
probe("test_celu", 0)
```

```text
X[flat 0]: 0.8439683 -> 1.843968
Y: [3, 3, 3, 1] -> [3, 3, 3, 1]
changed = 1
first [0, 0, 0, 0]: 0.8439683 -> 1.843968
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_celu](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_celu)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

Both `Celu` runs report one change. Editing flat index 13 moves the output at `[1, 1, 1, 0]` from `0.01665257` to `1.016653`. Editing 0 changes `[0, 0, 0, 0]` from `0.8439683` to `1.843968`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_celu` were swapped, what would a count-only test miss? How would you check both `[1, 1, 1, 0]` and `[0, 0, 0, 0]`?
