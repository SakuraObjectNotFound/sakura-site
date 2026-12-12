---
title: "Mod in ONNX — mixed sign float32"
description: "Trace Mod on fixture test_mod_mixed_sign_float32 at opset 13. Change one element, hold the other feeds fixed and count the output values that move beyond tolerance."
pubDate: 2026-12-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
summaryZh: "在 ONNX 13 号算子集中观察张量求余。固定 test_mod_mixed_sign_float32 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
---

Archive date 2026-12-02. First published on 2026-12-12.

Sign and the chosen remainder convention matter around zero. The inputs come from the ONNX 1.18.0 node tests. Check the unmodified run against the supplied reference tensors before changing a single value in the first input.

## Inspect the inputs and operator attributes
| Input | Type | Shape | First values |
|---|---|---|---|
| `x` | `float32` | `[6]` | `-4.3, 7.2, 5, 4.3` |
| `y` | `float32` | `[6]` | `2.1, -3.4, 8, -2.1` |

Explicit node attributes are `{"fmod": 1}`.

## Reproduce the perturbation
In Python 3.13, install the versions below and save the [experiment helper](/labs/onnx_lab.py) as `onnx_lab.py`. Run the Python example in that directory. The ONNX wheel includes the model and reference tensors.
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_mod_mixed_sign_float32", 3)
```

## See which outputs respond

```text
x[flat 3]: 4.3 -> 5.3
z: [6] -> [6]
changed = 1
first [3]: 0.1000004 -> 1.1
```
Floating-point comparisons use relative tolerance 1e-5 and absolute tolerance 1e-6. Integers and booleans are compared exactly. A shape change is reported separately.

## Sources and further reading
- [2025-05-12 · ONNX 1.18.0 · test_mod_mixed_sign_float32](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_mod_mixed_sign_float32)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [Mod in ONNX — broadcast](/blog/ai-onnx-mod-broadcast/)
- [2026-12 tutorial archive](/blog/month/2026-12/)

## Reflections
I would put the first checkpoint on `z` at `[3]`. It moves from `0.1000004` to `1.1`, with 1 positions beyond tolerance in this output. Inspecting only the first element can miss that response.

## A question to consider
Move the same change to another valid position in `x` if one is available, or try a second value. Which output coordinates do you expect to move, and how would you check?
