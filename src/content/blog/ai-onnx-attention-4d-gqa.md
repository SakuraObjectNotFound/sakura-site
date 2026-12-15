---
title: "Attention in ONNX — 4d gqa"
description: "So much for bringing just one friend. The edit changes 8 output values. In test_attention_4d_gqa (opset 23), flat index 288 of Q goes from 0.4973914 to 1.497391."
pubDate: 2026-10-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "谁说一人只能带一位朋友？输出端有 8 处变化。ONNX Attention（opset 23，test_attention_4d_gqa）中，Q 展平后下标 288 处的值从 0.4973914 改为 1.497391。"
---

One changed component can affect several positions through the attention weights.

At flat index 288 in `Q`, change `0.4973914` to `1.497391`. 8 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `Q` | `float32` | `[2, 9, 4, 8]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `K` | `float32` | `[2, 3, 6, 8]` | `0.1604676, 0.8863047, 0.4463944, 0.9078756` |
| `V` | `float32` | `[2, 3, 6, 8]` | `0.6002129, 0.9631973, 0.1478013, 0.2569166` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_attention_4d_gqa", 288)
```

## What changed in the output

```text
Q[flat 288]: 0.4973914 -> 1.497391
Y: [2, 9, 4, 8] -> [2, 9, 4, 8]
changed = 8
first [1, 0, 0, 0]: 0.4974971 -> 0.4848378
```

## Try a different input position

```python
probe("test_attention_4d_gqa", 0)
```

```text
Q[flat 0]: 0.5488135 -> 1.548814
Y: [2, 9, 4, 8] -> [2, 9, 4, 8]
changed = 8
first [0, 0, 0, 0]: 0.6527755 -> 0.6620674
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_attention_4d_gqa](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_attention_4d_gqa)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Attention in ONNX — 4d softcap](/blog/ai-onnx-attention-4d-softcap/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections

I changed flat indices 288 and 0 of `Q` in separate `Attention` runs. Each run changed 8 entries in `Y`. The first reported coordinates were `[1, 0, 0, 0]` and `[0, 0, 0, 0]`. I would print both full `positions` arrays and intersect them to find outputs affected by both edits.

## A question to consider

In `test_attention_4d_gqa`, can `first` tell you how much the two sets of 8 positions overlap? Which indices would you retain?
