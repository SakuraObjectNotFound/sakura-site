---
title: "BlackmanWindow in ONNX — a one-element change"
description: "Trace BlackmanWindow on fixture test_blackmanwindow at opset 17. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-07-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 17 号算子集中观察Blackman 窗。固定 test_blackmanwindow 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Window length sets the number of coefficients in a spectral analysis frame.

At flat index 0 in `x`, change `10` to `11`. The shape of `y` changes from `[10]` to `[11]`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `int32` | `[]` | `10` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_blackmanwindow", 0)
```

## What changed in the output

```text
x[flat 0]: 10 -> 11
y: [10] -> [11]
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_blackmanwindow](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_blackmanwindow)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [BlackmanWindow in ONNX — symmetric](/blog/ai-onnx-blackmanwindow-symmetric/)
- [2026-07 tutorial archive](/blog/month/2026-07/)

## Reflections

The shape of `y` moves from `[10]` to `[11]`. The caller must establish how coordinates correspond before comparing elements.

Compare this run with [`test_hammingwindow_symmetric`](/blog/ai-onnx-hammingwindow-symmetric/). Start with `periodic` (omitted here, `0` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_blackmanwindow`, replace the single input value while preserving its type and shape. Which output would you examine first?
