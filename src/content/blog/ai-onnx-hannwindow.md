---
title: "HannWindow in ONNX — a one-element change"
description: "Trace HannWindow on fixture test_hannwindow at opset 17. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-02-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 17 号算子集中观察Hann 窗。固定 test_hannwindow 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The chosen window length determines how a frame is tapered before a transform.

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

probe("test_hannwindow", 0)
```

## What changed in the output

```text
x[flat 0]: 10 -> 11
y: [10] -> [11]
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_hannwindow](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_hannwindow)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 tutorial archive](/blog/month/2026-02/)

## Reflections

The shape of `y` moves from `[10]` to `[11]`. The caller must establish how coordinates correspond before comparing elements.

Compare this run with [`test_blackmanwindow_symmetric`](/blog/ai-onnx-blackmanwindow-symmetric/). Start with `periodic` (omitted here, `0` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_hannwindow`, replace the single input value while preserving its type and shape. Which output would you examine first?
