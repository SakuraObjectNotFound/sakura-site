---
title: "MelWeightMatrix in ONNX — a one-element change"
description: "Check the seating plan before comparing the guests. In test_melweightmatrix, flat index 0 of num_mel_bins goes from 8 to 9 and the shape of output goes from [9, 8] to [9, 9]."
pubDate: 2026-10-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "先别急着逐项找不同，连形状都变了。ONNX MelWeightMatrix 的 test_melweightmatrix 里，num_mel_bins 展平后下标 0 处的值从 8 改为 9，输出 output 的形状从 [9, 8] 变成 [9, 9]。"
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
