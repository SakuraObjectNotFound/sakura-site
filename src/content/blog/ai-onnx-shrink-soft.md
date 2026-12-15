---
title: "Shrink in ONNX — soft"
description: "The output keeps a straight face. No difference clears the tolerance. Hold the other inputs fixed in test_shrink_soft (opset 9) while flat index 2 of x goes from 0 to 1."
pubDate: 2026-08-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "这回输出很沉得住气，没一个位置超出容差。在 ONNX Shrink 的 test_shrink_soft 样例里，x 展平后下标 2 处的值从 0 改为 1，其余输入不动。"
---

Values in the dead zone can map to the same output even after a small change.

At flat index 2 in `x`, change `0` to `1`. All values in `y` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[5]` | `-2, -1, 0, 1` |

Explicit node attributes are `{"bias": 1.5, "lambd": 1.5}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_shrink_soft", 2)
```

## What changed in the output

```text
x[flat 2]: 0 -> 1
y: [5] -> [5]
changed = 0
```

## Try a different input position

```python
probe("test_shrink_soft", 0)
```

```text
x[flat 0]: -2 -> -1
y: [5] -> [5]
changed = 1
first [0]: -0.5 -> 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_shrink_soft](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_shrink_soft)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-08 tutorial archive](/blog/month/2026-08/)

## Reflections

Each run starts from the original `Shrink` fixture. Perturbing `x` at flat index 2 (`0` to `1`) changes 0 entries in `y`, compared with 1 at index 0 (`-2` to `-1`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_shrink_hard`](/blog/ai-onnx-shrink-hard/). Start with `bias` (`1.5` here, omitted there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_shrink_soft`, use the same starting value at indices 2 and 0 and repeat both runs. Would the counts follow the values or the positions?
