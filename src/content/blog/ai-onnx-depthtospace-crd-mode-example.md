---
title: "DepthToSpace in ONNX — crd mode"
description: "One edit in, exactly one changed value out. A coincidence? Hold the other inputs fixed in test_depthtospace_crd_mode_example (opset 13) while flat index 24 of x goes from 36 to 37."
pubDate: 2026-11-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入换了个数，输出也恰好只换了一个。巧合吗？在 ONNX DepthToSpace 的 test_depthtospace_crd_mode_example 样例里，x 展平后下标 24 处的值从 36 改为 37，其余输入不动。"
---

Look for the changed value at a new spatial coordinate.

At flat index 24 in `x`, change `36` to `37`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 8, 2, 3]` | `0, 1, 2, 3` |

Explicit node attributes are `{"blocksize": 2, "mode": "CRD"}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_depthtospace_crd_mode_example", 24)
```

## What changed in the output

```text
x[flat 24]: 36 -> 37
y: [1, 2, 4, 6] -> [1, 2, 4, 6]
changed = 1
first [0, 1, 0, 0]: 36 -> 37
```

## Try a different input position

```python
probe("test_depthtospace_crd_mode_example", 0)
```

```text
x[flat 0]: 0 -> 1
y: [1, 2, 4, 6] -> [1, 2, 4, 6]
changed = 1
first [0, 0, 0, 0]: 0 -> 1
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_depthtospace_crd_mode_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_depthtospace_crd_mode_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [DepthToSpace in ONNX — a one-element change](/blog/ai-onnx-depthtospace-example/)
- [2026-11 tutorial archive](/blog/month/2026-11/)

## Reflections

Both `DepthToSpace` runs report one change. Editing flat index 24 moves the output at `[0, 1, 0, 0]` from `36` to `37`. Editing 0 changes `[0, 0, 0, 0]` from `0` to `1`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_depthtospace_crd_mode_example` were swapped, what would a count-only test miss? How would you check both `[0, 1, 0, 0]` and `[0, 0, 0, 0]`?
