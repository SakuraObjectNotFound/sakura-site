---
title: "RotaryEmbedding in ONNX — no position ids"
description: "In test_rotary_embedding_no_position_ids (opset 23), flat index 96 of input goes from 0.5865129 to 1.586513. One edit in the log, 2 changed output values on the tally."
pubDate: 2026-05-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "ONNX RotaryEmbedding（opset 23，test_rotary_embedding_no_position_ids）中，input 展平后下标 96 处的值从 0.5865129 改为 1.586513。输入端只改一笔，输出端的清单却有 2 行变化要记。"
---

Pairs of coordinates share a position-dependent rotation.

At flat index 96 in `input`, change `0.5865129` to `1.586513`. 2 values change in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[2, 4, 3, 8]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `cos_cache` | `float32` | `[2, 3, 4]` | `0.3200172, 0.3834639, 0.5883171, 0.8310484` |
| `sin_cache` | `float32` | `[2, 3, 4]` | `0.186193, 0.9443724, 0.7395508, 0.4904588` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_rotary_embedding_no_position_ids", 96)
```

## What changed in the output

```text
input[flat 96]: 0.5865129 -> 1.586513
output: [2, 4, 3, 8] -> [2, 4, 3, 8]
changed = 2
first [1, 0, 0, 0]: 0.5389175 -> 1.486288
```

## Try a different input position

```python
probe("test_rotary_embedding_no_position_ids", 0)
```

```text
input[flat 0]: 0.5488135 -> 1.548814
output: [2, 4, 3, 8] -> [2, 4, 3, 8]
changed = 2
first [0, 0, 0, 0]: 0.09674819 -> 0.4167654
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_rotary_embedding_no_position_ids](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_rotary_embedding_no_position_ids)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [RotaryEmbedding in ONNX — interleaved](/blog/ai-onnx-rotary-embedding-interleaved/)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections

I changed flat indices 96 and 0 of `input` in separate `RotaryEmbedding` runs. Each run changed 2 entries in `output`. The first reported coordinates were `[1, 0, 0, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

Compare this run with [`test_rotary_embedding_with_rotary_dim`](/blog/ai-onnx-rotary-embedding-with-rotary-dim/). Start with `rotary_embedding_dim` (omitted here, `4` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_rotary_embedding_no_position_ids`, can `first` tell you how much the two sets of 2 positions overlap? Which indices would you retain?
