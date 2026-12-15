---
title: "Attention in ONNX — 4d scaled"
description: "One pebble dropped. The ripple reaches 8 output positions. Hold the other inputs fixed in test_attention_4d_scaled (opset 23) while flat index 96 of Q goes from 0.5865129 to 1.586513."
pubDate: 2026-06-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "一颗石子落下去，输出里数到了 8 处涟漪。在 ONNX Attention 的 test_attention_4d_scaled 样例里，Q 展平后下标 96 处的值从 0.5865129 改为 1.586513，其余输入不动。"
---

One changed component can affect several positions through the attention weights.

At flat index 96 in `Q`, change `0.5865129` to `1.586513`. 8 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `Q` | `float32` | `[2, 3, 4, 8]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `K` | `float32` | `[2, 3, 6, 8]` | `0.186193, 0.9443724, 0.7395508, 0.4904588` |
| `V` | `float32` | `[2, 3, 6, 8]` | `0.07086978, 0.292794, 0.1523547, 0.4174864` |

Explicit node attributes are `{"scale": 0.009999999776482582}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_attention_4d_scaled", 96)
```

## What changed in the output

```text
Q[flat 96]: 0.5865129 -> 1.586513
Y: [2, 3, 4, 8] -> [2, 3, 4, 8]
changed = 8
first [1, 0, 0, 0]: 0.6648621 -> 0.6642372
```

## Try a different input position

```python
probe("test_attention_4d_scaled", 0)
```

```text
Q[flat 0]: 0.5488135 -> 1.548814
Y: [2, 3, 4, 8] -> [2, 3, 4, 8]
changed = 8
first [0, 0, 0, 0]: 0.5180612 -> 0.5180906
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_attention_4d_scaled](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_attention_4d_scaled)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Attention in ONNX — 3d](/blog/ai-onnx-attention-3d/)
- [2026-06 tutorial archive](/blog/month/2026-06/)

## Reflections

I changed flat indices 96 and 0 of `Q` in separate `Attention` runs. Each run changed 8 entries in `Y`. The first reported coordinates were `[1, 0, 0, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

Compare this run with [`test_attention_4d_softcap`](/blog/ai-onnx-attention-4d-softcap/). Start with `scale` (`0.009999999776482582` here, omitted there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_attention_4d_scaled`, can `first` tell you how much the two sets of 8 positions overlap? Which indices would you retain?
