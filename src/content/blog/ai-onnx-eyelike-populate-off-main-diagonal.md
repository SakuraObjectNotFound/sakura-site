---
title: "EyeLike in ONNX — populate off main diagonal"
description: "Yes, the edit went through. Every output difference is within tolerance. In test_eyelike_populate_off_main_diagonal (opset 22), flat index 10 of x goes from 70 to 71."
pubDate: 2026-10-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "先别怀疑没按保存，差异确实全在容差以内。ONNX EyeLike（opset 22，test_eyelike_populate_off_main_diagonal）中，x 展平后下标 10 处的值从 70 改为 71。"
---

The operator reads shape information and constructs a diagonal pattern.

At flat index 10 in `x`, change `70` to `71`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int32` | `[4, 5]` | `44, 47, 64, 67` |

Explicit node attributes are `{"dtype": 1, "k": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_eyelike_populate_off_main_diagonal", 10)
```

## What changed in the output

```text
x[flat 10]: 70 -> 71
y: [4, 5] -> [4, 5]
changed = 0
```

## Try a different input position

```python
probe("test_eyelike_populate_off_main_diagonal", 0)
```

```text
x[flat 0]: 44 -> 45
y: [4, 5] -> [4, 5]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_eyelike_populate_off_main_diagonal](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_eyelike_populate_off_main_diagonal)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [EyeLike in ONNX — with dtype](/blog/ai-onnx-eyelike-with-dtype/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

In `EyeLike`, neither the first edit (`70` to `71`) nor the second (`44` to `45`) changed `y` beyond tolerance. That covers just two changes, at indices 10 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_eyelike_populate_off_main_diagonal`. Which value would you change first to make at least one difference visible in `y`, and why?
