---
title: "Compress in ONNX — default axis"
description: "Trace Compress on fixture test_compress_default_axis at opset 11. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-09-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 11 号算子集中观察按条件压缩。固定 test_compress_default_axis 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

The condition vector controls which entries survive and whether their positions shift.

At flat index 3 in `input`, change `4` to `5`. All values in `output` stay within tolerance.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[3, 2]` | `1, 2, 3, 4` |
| `condition` | `bool` | `[5]` | `False, True, False, False` |

This node uses default attributes.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_compress_default_axis", 3)
```

## What changed in the output

```text
input[flat 3]: 4 -> 5
output: [2] -> [2]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_compress_default_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_compress_default_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Compress in ONNX — 1](/blog/ai-onnx-compress-1/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections
Changing `input` produced no difference above tolerance in `output`. I would move the probe or cross a value boundary before drawing a conclusion about sensitivity.

## A question to consider
None of the 2 values in `output` crossed the tolerance. Which input could distinguish a rounding effect from a change masked by the operator?
