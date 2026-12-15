---
title: "GlobalMaxPool in ONNX — a one-element change"
description: "Hold the other inputs fixed in test_globalmaxpool (opset 22) while flat index 37 of x goes from 1.20238 to 2.20238. Overlay the two outputs. Only one spot lights up beyond tolerance."
pubDate: 2026-04-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX GlobalMaxPool 的 test_globalmaxpool 样例里，x 展平后下标 37 处的值从 1.20238 改为 2.20238，其余输入不动。把两份输出叠起来，容差之外只亮一个点。"
---

A changed non-winning input can leave the pooled maximum unchanged.

At flat index 37 in `x`, change `1.20238` to `2.20238`. One value changes in `y`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 5, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_globalmaxpool", 37)
```

## What changed in the output

```text
x[flat 37]: 1.20238 -> 2.20238
y: [1, 3, 1, 1] -> [1, 3, 1, 1]
changed = 1
first [0, 1, 0, 0]: 1.950775 -> 2.20238
```

## Try a different input position

```python
probe("test_globalmaxpool", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [1, 3, 1, 1] -> [1, 3, 1, 1]
changed = 1
first [0, 0, 0, 0]: 2.269755 -> 2.764052
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_globalmaxpool](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_globalmaxpool)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [GlobalMaxPool in ONNX — precomputed](/blog/ai-onnx-globalmaxpool-precomputed/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Both `GlobalMaxPool` runs report one change. Editing flat index 37 moves the output at `[0, 1, 0, 0]` from `1.950775` to `2.20238`. Editing 0 changes `[0, 0, 0, 0]` from `2.269755` to `2.764052`. A count alone would miss a misplaced value.

## A question to consider

If the two results in `test_globalmaxpool` were swapped, what would a count-only test miss? How would you check both `[0, 1, 0, 0]` and `[0, 0, 0, 0]`?
