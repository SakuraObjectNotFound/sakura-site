---
title: "EyeLike in ONNX — without dtype"
description: "Trace EyeLike on fixture test_eyelike_without_dtype at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-12-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察生成对角张量。固定 test_eyelike_without_dtype 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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
