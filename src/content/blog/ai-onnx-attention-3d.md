---
title: "Attention in ONNX — 3d"
description: "One pebble dropped. The ripple reaches 8 output positions. In test_attention_3d (opset 23), flat index 96 of Q goes from 0.5865129 to 1.586513."
pubDate: 2026-04-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "一颗石子落下去，输出里数到了 8 处涟漪。ONNX Attention（opset 23，test_attention_3d）中，Q 展平后下标 96 处的值从 0.5865129 改为 1.586513。"
---

One changed component can affect several positions through the attention weights.

At flat index 96 in `Q`, change `0.5865129` to `1.586513`. 8 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `Q` | `float32` | `[2, 4, 24]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `K` | `float32` | `[2, 6, 24]` | `0.186193, 0.9443724, 0.7395508, 0.4904588` |
| `V` | `float32` | `[2, 6, 24]` | `0.07086978, 0.292794, 0.1523547, 0.4174864` |

Explicit node attributes are `{"kv_num_heads": 3, "q_num_heads": 3}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_attention_3d", 96)
```

## What changed in the output

```text
Q[flat 96]: 0.5865129 -> 1.586513
Y: [2, 4, 24] -> [2, 4, 24]
changed = 8
first [1, 0, 0]: 0.6427867 -> 0.6216201
```

## Try a different input position

```python
probe("test_attention_3d", 0)
```

```text
Q[flat 0]: 0.5488135 -> 1.548814
Y: [2, 4, 24] -> [2, 4, 24]
changed = 8
first [0, 0, 0]: 0.5014647 -> 0.5021448
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_attention_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_attention_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Attention in ONNX — 3d gqa](/blog/ai-onnx-attention-3d-gqa/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

I changed flat indices 96 and 0 of `Q` in separate `Attention` runs. Each run changed 8 entries in `Y`. The first reported coordinates were `[1, 0, 0]` and `[0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

Compare this run with [`test_attention_3d_scaled`](/blog/ai-onnx-attention-3d-scaled/). Start with `scale` (omitted here, `0.009999999776482582` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_attention_3d`, can `first` tell you how much the two sets of 8 positions overlap? Which indices would you retain?
