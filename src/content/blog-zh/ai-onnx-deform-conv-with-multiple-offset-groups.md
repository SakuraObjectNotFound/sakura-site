---
title: "ONNX DeformConv：含 多项 偏移 组"
description: "在 ONNX 22 号算子集中观察可变形卷积。固定 test_deform_conv_with_multiple_offset_groups 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-09-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

学到的偏移量会改变卷积核读入的位置。

把输入 `X` 展平后，将索引 9 处的值从 `8` 改为 `9`。输出 `Y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[1, 2, 3, 3]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 2, 2, 2]` | `1, 1, 1, 1` |
| `offset` | `float32` | `[1, 16, 2, 2]` | `0.5, 0, 0, 0` |

模型显式指定的属性为 `{"kernel_shape": [2, 2], "offset_group": 2, "pads": [0, 0, 0, 0]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_deform_conv_with_multiple_offset_groups", 9)
```

## 输出结果

```text
X[flat 9]: 8 -> 9
Y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 1
first [0, 0, 0, 0]: 33.5 -> 34.5
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_deform_conv_with_multiple_offset_groups](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_deform_conv_with_multiple_offset_groups)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX DeformConv：含 掩码 偏置](/zh/blog/ai-onnx-deform-conv-with-mask-bias/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感
我会先在输出 `Y` 的 `[0, 0, 0, 0]` 设检查点。该位置从 `33.5` 变到 `34.5`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`Y` 有 3 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
