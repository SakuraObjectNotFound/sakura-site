---
title: "GlobalMaxPool in ONNX — precomputed"
description: "Trace GlobalMaxPool on fixture test_globalmaxpool_precomputed at opset 22. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-03-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 22 号算子集中观察全局最大池化。固定 test_globalmaxpool_precomputed 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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
