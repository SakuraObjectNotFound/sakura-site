---
title: "Attention in ONNX — 4d gqa"
description: "Trace Attention on fixture test_attention_4d_gqa at opset 23. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-10-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 23 号算子集中观察注意力权重与输出。固定 test_attention_4d_gqa 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

One changed component can affect several positions through the attention weights. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

At flat index 288 in `Q`, change `0.4973914` to `1.497391`. 8 values change in `Y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `Q` | `float32` | `[2, 9, 4, 8]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `K` | `float32` | `[2, 3, 6, 8]` | `0.1604676, 0.8863047, 0.4463944, 0.9078756` |
| `V` | `float32` | `[2, 3, 6, 8]` | `0.6002129, 0.9631973, 0.1478013, 0.2569166` |

The node has no explicit attributes. The linked model records the node and the order of its feeds.

## Run the experiment
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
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
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_attention_4d_gqa](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_attention_4d_gqa)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Attention in ONNX — 4d softcap](/blog/ai-onnx-attention-4d-softcap/)
- [2026-10 tutorial archive](/blog/month/2026-10/)

## Reflections
I would put the first checkpoint on `Y` at `[1, 0, 0, 0]`. It moves from `0.4974971` to `0.4848378`, with 8 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `Q` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
