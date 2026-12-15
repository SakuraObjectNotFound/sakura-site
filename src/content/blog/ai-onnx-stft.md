---
title: "STFT in ONNX — a one-element change"
description: "One edit in the log, 18 changed output values on the tally. Hold the other inputs fixed in test_stft (opset 17) while flat index 64 of signal goes from 64 to 65."
pubDate: 2026-05-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "输入端只改一笔，输出端的清单却有 18 行变化要记。在 ONNX STFT 的 test_stft 样例里，signal 展平后下标 64 处的值从 64 改为 65，其余输入不动。"
---

Overlapping frames can carry one sample into several spectral bins.

At flat index 64 in `signal`, change `64` to `65`. 18 values change in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `signal` | `float32` | `[1, 128, 1]` | `0, 1, 2, 3` |
| `frame_step` | `int64` | `[]` | `8` |
| `frame_length` | `int64` | `[]` | `16` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_stft", 64)
```

## What changed in the output

```text
signal[flat 64]: 64 -> 65
output: [1, 15, 9, 2] -> [1, 15, 9, 2]
changed = 18
first [0, 7, 0, 0]: 1016 -> 1017
```

## Try a different input position

```python
probe("test_stft", 0)
```

```text
signal[flat 0]: 0 -> 1
output: [1, 15, 9, 2] -> [1, 15, 9, 2]
changed = 9
first [0, 0, 0, 0]: 120 -> 121
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_stft](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_stft)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

Each run starts from the original `STFT` fixture. Perturbing `signal` at flat index 64 (`64` to `65`) changes 18 entries in `output`, compared with 9 at index 0 (`0` to `1`). Both the location and the value at that location can matter. I would isolate them in a third run.

## A question to consider

In `test_stft`, use the same starting value at indices 64 and 0 and repeat both runs. Would the counts follow the values or the positions?
