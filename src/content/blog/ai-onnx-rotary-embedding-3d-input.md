---
title: "RotaryEmbedding in ONNX — 3d input"
description: "One pebble dropped. The ripple reaches 2 output positions. Hold the other inputs fixed in test_rotary_embedding_3d_input (opset 23) while flat index 96 of input goes from 0.5865129 to 1.586513."
pubDate: 2026-10-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "一颗石子落下去，输出里数到了 2 处涟漪。在 ONNX RotaryEmbedding 的 test_rotary_embedding_3d_input 样例里，input 展平后下标 96 处的值从 0.5865129 改为 1.586513，其余输入不动。"
---

Pairs of coordinates share a position-dependent rotation.

At flat index 96 in `input`, change `0.5865129` to `1.586513`. 2 values change in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[2, 3, 32]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `cos_cache` | `float32` | `[50, 4]` | `0.0163285, 0.1852323, 0.4012595, 0.9292914` |
| `sin_cache` | `float32` | `[50, 4]` | `0.05802916, 0.4344166, 0.3117959, 0.6963435` |
| `position_ids` | `int64` | `[2, 3]` | `9, 47, 36, 24` |

Explicit node attributes are `{"num_heads": 4}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_rotary_embedding_3d_input", 96)
```

## What changed in the output

```text
input[flat 96]: 0.5865129 -> 1.586513
output: [2, 3, 32] -> [2, 3, 32]
changed = 2
first [1, 0, 0]: -0.02277941 -> 0.5292988
```

## Try a different input position

```python
probe("test_rotary_embedding_3d_input", 0)
```

```text
input[flat 0]: 0.5488135 -> 1.548814
output: [2, 3, 32] -> [2, 3, 32]
changed = 2
first [0, 0, 0]: 0.1960102 -> 0.7133188
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_rotary_embedding_3d_input](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_rotary_embedding_3d_input)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [RotaryEmbedding in ONNX — no position ids rotary dim](/blog/ai-onnx-rotary-embedding-no-position-ids-rotary-dim/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

I changed flat indices 96 and 0 of `input` in separate `RotaryEmbedding` runs. Each run changed 2 entries in `output`. The first reported coordinates were `[1, 0, 0]` and `[0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_rotary_embedding_3d_input`, can `first` tell you how much the two sets of 2 positions overlap? Which indices would you retain?
