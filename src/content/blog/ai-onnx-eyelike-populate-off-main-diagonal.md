---
title: "EyeLike in ONNX — populate off main diagonal"
description: "Trace EyeLike on fixture test_eyelike_populate_off_main_diagonal at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察生成对角张量。固定 test_eyelike_populate_off_main_diagonal 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_eyelike_populate_off_main_diagonal](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_eyelike_populate_off_main_diagonal)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [EyeLike in ONNX — with dtype](/blog/ai-onnx-eyelike-with-dtype/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
Changing `x` produced no difference above tolerance in `y`. I would move the probe or cross a value boundary before drawing a conclusion about sensitivity.

## A question to consider
None of the 20 values in `y` crossed the tolerance. Which input could distinguish a rounding effect from a change masked by the operator?
