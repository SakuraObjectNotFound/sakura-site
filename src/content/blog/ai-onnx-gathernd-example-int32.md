---
title: "GatherND in ONNX — int32"
description: "Trace GatherND on fixture test_gathernd_example_int32 at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-05-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察多维坐标取值。固定 test_gathernd_example_int32 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The length of each index tuple controls the slice copied into the output.

At flat index 2 in `data`, change `2` to `3`. All values in `output` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `data` | `int32` | `[2, 2]` | `0, 1, 2, 3` |
| `indices` | `int64` | `[2, 2]` | `0, 0, 1, 1` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gathernd_example_int32", 2)
```

## What changed in the output

```text
data[flat 2]: 2 -> 3
output: [2] -> [2]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_gathernd_example_int32](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gathernd_example_int32)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 tutorial archive](/blog/month/2026-05/)

## Reflections
Changing `data` produced no difference above tolerance in `output`. I would move the probe or cross a value boundary before drawing a conclusion about sensitivity.

## A question to consider
None of the 2 values in `output` crossed the tolerance. Which input could distinguish a rounding effect from a change masked by the operator?
