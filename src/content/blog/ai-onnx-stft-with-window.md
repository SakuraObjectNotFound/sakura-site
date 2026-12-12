---
title: "STFT in ONNX — with window"
description: "Trace STFT on fixture test_stft_with_window at opset 17. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 17 号算子集中观察短时傅里叶变换。固定 test_stft_with_window 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Overlapping frames can carry one sample into several spectral bins.

At flat index 64 in `signal`, change `64` to `65`. 9 values change in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `signal` | `float32` | `[1, 128, 1]` | `0, 1, 2, 3` |
| `frame_step` | `int64` | `[]` | `8` |
| `window` | `float32` | `[16]` | `1, 0.9619398, 0.8535534, 0.6913418` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_stft_with_window", 64)
```

## What changed in the output

```text
signal[flat 64]: 64 -> 65
output: [1, 15, 9, 2] -> [1, 15, 9, 2]
changed = 9
first [0, 8, 0, 0]: 568.0001 -> 569.0001
```

## Try a different input position

```python
probe("test_stft_with_window", 0)
```

```text
signal[flat 0]: 0 -> 1
output: [1, 15, 9, 2] -> [1, 15, 9, 2]
changed = 9
first [0, 0, 0, 0]: 56 -> 57
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_stft_with_window](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_stft_with_window)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [STFT in ONNX — a one-element change](/blog/ai-onnx-stft/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

I changed flat indices 64 and 0 of `signal` in separate `STFT` runs. Each run changed 9 entries in `output`. The first reported coordinates were `[0, 8, 0, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_stft_with_window`, can `first` tell you how much the two sets of 9 positions overlap? Which indices would you retain?
