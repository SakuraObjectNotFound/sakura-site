---
title: "Compress in ONNX — default axis"
description: "We have a witness to the edit, but no output difference beyond tolerance. Hold the other inputs fixed in test_compress_default_axis (opset 11) while flat index 3 of input goes from 4 to 5."
pubDate: 2026-09-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "改动有凭有据，输出却没露出超过容差的破绽。在 ONNX Compress 的 test_compress_default_axis 样例里，input 展平后下标 3 处的值从 4 改为 5，其余输入不动。"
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

## Try a different input position

```python
probe("test_compress_default_axis", 0)
```

```text
input[flat 0]: 1 -> 2
output: [2] -> [2]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_compress_default_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_compress_default_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Compress in ONNX — 1](/blog/ai-onnx-compress-1/)
- [2026-09 tutorial archive](/blog/month/2026-09/)

## Reflections

In `Compress`, neither the first edit (`4` to `5`) nor the second (`1` to `2`) changed `output` beyond tolerance. That covers just two changes, at indices 3 and 0. I would keep those input pairs alongside a positive control that does affect the output.

## A question to consider

Look at the inputs for `test_compress_default_axis`. Which value would you change first to make at least one difference visible in `output`, and why?
