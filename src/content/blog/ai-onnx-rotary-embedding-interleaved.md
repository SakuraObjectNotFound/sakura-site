---
title: "RotaryEmbedding in ONNX — interleaved"
description: "A ripple reaches 2 output positions beyond tolerance. In test_rotary_embedding_interleaved (opset 23), flat index 96 of input goes from 0.5865129 to 1.586513."
pubDate: 2026-04-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "这次有连锁反应，2 个输出位置的差异越过了容差。ONNX RotaryEmbedding（opset 23，test_rotary_embedding_interleaved）中，input 展平后下标 96 处的值从 0.5865129 改为 1.586513。"
---

Pairs of coordinates share a position-dependent rotation.

At flat index 96 in `input`, change `0.5865129` to `1.586513`. 2 values change in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[2, 4, 3, 8]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `cos_cache` | `float32` | `[50, 4]` | `0.0163285, 0.1852323, 0.4012595, 0.9292914` |
| `sin_cache` | `float32` | `[50, 4]` | `0.05802916, 0.4344166, 0.3117959, 0.6963435` |
| `position_ids` | `int64` | `[2, 3]` | `9, 47, 36, 24` |

Explicit node attributes are `{"interleaved": 1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_rotary_embedding_interleaved", 96)
```

## What changed in the output

```text
input[flat 96]: 0.5865129 -> 1.586513
output: [2, 4, 3, 8] -> [2, 4, 3, 8]
changed = 2
first [1, 0, 0, 0]: 0.3135197 -> 0.8655979
```

## Try a different input position

```python
probe("test_rotary_embedding_interleaved", 0)
```

```text
input[flat 0]: 0.5488135 -> 1.548814
output: [2, 4, 3, 8] -> [2, 4, 3, 8]
changed = 2
first [0, 0, 0, 0]: 0.1355255 -> 0.6528341
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_rotary_embedding_interleaved](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_rotary_embedding_interleaved)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

I changed flat indices 96 and 0 of `input` in separate `RotaryEmbedding` runs. Each run changed 2 entries in `output`. The first reported coordinates were `[1, 0, 0, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

Compare this run with [`test_rotary_embedding_no_position_ids_rotary_dim`](/blog/ai-onnx-rotary-embedding-no-position-ids-rotary-dim/). Start with `interleaved` (`1` here, omitted there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_rotary_embedding_interleaved`, can `first` tell you how much the two sets of 2 positions overlap? Which indices would you retain?
