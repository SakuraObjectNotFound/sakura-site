---
title: "EyeLike in ONNX — without dtype"
description: "The detective comes back empty-handed. Every difference is within tolerance. Hold the other inputs fixed in test_eyelike_without_dtype (opset 22) while flat index 8 of x goes from 36 to 37."
pubDate: 2026-12-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "数值侦探这次空手而归，逐项检查也没有差异越过容差。在 ONNX EyeLike 的 test_eyelike_without_dtype 样例里，x 展平后下标 8 处的值从 36 改为 37，其余输入不动。"
---

The operator reads shape information and constructs a diagonal pattern.

At flat index 8 in `x`, change `36` to `37`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int32` | `[4, 4]` | `44, 47, 64, 67` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_eyelike_without_dtype", 8)
```

## What changed in the output

```text
x[flat 8]: 36 -> 37
y: [4, 4] -> [4, 4]
changed = 0
```

## Try a different input position

```python
probe("test_eyelike_without_dtype", 0)
```

```text
x[flat 0]: 44 -> 45
y: [4, 4] -> [4, 4]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_eyelike_without_dtype](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_eyelike_without_dtype)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [EyeLike in ONNX — populate off main diagonal](/blog/ai-onnx-eyelike-populate-off-main-diagonal/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections

In `EyeLike`, neither the first edit (`36` to `37`) nor the second (`44` to `45`) changed `y` beyond tolerance. That covers just two changes, at indices 8 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_eyelike_without_dtype`. Which value would you change first to make at least one difference visible in `y`, and why?
