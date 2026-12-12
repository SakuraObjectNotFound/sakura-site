---
title: "Celu in ONNX — a one-element change"
description: "Trace Celu on fixture test_celu at opset 12. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-07-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 12 号算子集中观察CELU 激活。固定 test_celu 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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
