---
title: "Compress in ONNX — negative axis"
description: "One edit, one changed output value. Do the indices match too? In test_compress_negative_axis (opset 11), flat index 3 of input goes from 4 to 5."
pubDate: 2026-04-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "改一个，动一个。可它们的下标也一样吗？ONNX Compress（opset 11，test_compress_negative_axis）中，input 展平后下标 3 处的值从 4 改为 5。"
---

The condition vector controls which entries survive and whether their positions shift.

At flat index 3 in `input`, change `4` to `5`. One value changes in `output`.

## Inputs and operator settings
| Input | Type | Shape | First values |
|---|---|---|---|
| `input` | `float32` | `[3, 2]` | `1, 2, 3, 4` |
| `condition` | `bool` | `[2]` | `False, True` |

Explicit node attributes are `{"axis": -1}`.

## Run the experiment
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_compress_negative_axis", 3)
```

## What changed in the output

```text
input[flat 3]: 4 -> 5
output: [3, 1] -> [3, 1]
changed = 1
first [1, 0]: 4 -> 5
```

## Try a different input position

```python
probe("test_compress_negative_axis", 0)
```

```text
input[flat 0]: 1 -> 2
output: [3, 1] -> [3, 1]
changed = 0
```

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_compress_negative_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_compress_negative_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Compress in ONNX — 0](/blog/ai-onnx-compress-0/)
- [2026-04 tutorial archive](/blog/month/2026-04/)

## Reflections

Each run starts from the original `Compress` fixture. Perturbing `input` at flat index 3 (`4` to `5`) changes one entry in `output`, compared with 0 at index 0 (`1` to `2`). Both the location and the value at that location can matter. I would isolate them in a third run.

Compare this run with [`test_compress_0`](/blog/ai-onnx-compress-0/). Start with `axis` (`-1` here, `0` there). Check shapes separately from values to see where the setting makes a difference.

## A question to consider

In `test_compress_negative_axis`, use the same starting value at indices 3 and 0 and repeat both runs. Would the counts follow the values or the positions?
