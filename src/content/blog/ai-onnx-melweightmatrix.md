---
title: "MelWeightMatrix in ONNX — a one-element change"
description: "Trace MelWeightMatrix on fixture test_melweightmatrix at opset 17. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 17 号算子集中观察梅尔滤波权重。固定 test_melweightmatrix 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The frequency-bin and mel-bin counts determine the layout of the filter bank.

At flat index 0 in `num_mel_bins`, change `8` to `9`. The shape of `output` changes from `[9, 8]` to `[9, 9]`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `num_mel_bins` | `int32` | `[]` | `8` |
| `dft_length` | `int32` | `[]` | `16` |
| `sample_rate` | `int32` | `[]` | `8192` |
| `lower_edge_hertz` | `float32` | `[]` | `0` |
| `upper_edge_hertz` | `float32` | `[]` | `4096` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_melweightmatrix", 0)
```

## What changed in the output

```text
num_mel_bins[flat 0]: 8 -> 9
output: [9, 8] -> [9, 9]
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_melweightmatrix](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_melweightmatrix)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

The shape of `output` moves from `[9, 8]` to `[9, 9]`. The caller must establish how coordinates correspond before comparing elements.

## A question to consider

In `test_melweightmatrix`, replace the single input value while preserving its type and shape. Which output would you examine first?
