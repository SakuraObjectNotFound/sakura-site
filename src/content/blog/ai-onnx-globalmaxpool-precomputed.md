---
title: "GlobalMaxPool in ONNX — precomputed"
description: "We marked the input. No trace exceeds tolerance at the output. Hold the other inputs fixed in test_globalmaxpool_precomputed (opset 22) while flat index 4 of x goes from 5 to 6."
pubDate: 2026-03-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "给输入留个记号，输出端却找不到超出容差的痕迹。在 ONNX GlobalMaxPool 的 test_globalmaxpool_precomputed 样例里，x 展平后下标 4 处的值从 5 改为 6，其余输入不动。"
---

A changed non-winning input can leave the pooled maximum unchanged.

At flat index 4 in `x`, change `5` to `6`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 3, 3]` | `1, 2, 3, 4` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_globalmaxpool_precomputed", 4)
```

## What changed in the output

```text
x[flat 4]: 5 -> 6
y: [1, 1, 1, 1] -> [1, 1, 1, 1]
changed = 0
```

## Try a different input position

```python
probe("test_globalmaxpool_precomputed", 0)
```

```text
x[flat 0]: 1 -> 2
y: [1, 1, 1, 1] -> [1, 1, 1, 1]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_globalmaxpool_precomputed](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_globalmaxpool_precomputed)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 tutorial archive](/blog/month/2026-03/)

## Reflections

In `GlobalMaxPool`, neither the first edit (`5` to `6`) nor the second (`1` to `2`) changed `y` beyond tolerance. That covers just two changes, at indices 4 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_globalmaxpool_precomputed`. Which value would you change first to make at least one difference visible in `y`, and why?
