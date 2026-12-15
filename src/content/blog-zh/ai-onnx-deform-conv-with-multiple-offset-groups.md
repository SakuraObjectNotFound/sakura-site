---
title: "ONNX DeformConv：使用多组偏移量"
description: "在 ONNX DeformConv 的 test_deform_conv_with_multiple_offset_groups 样例里，X 展平后下标 9 处的值从 8 改为 9，其余输入不动。只有一个位置的变化超过了容差。猜猜在哪儿？"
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

## 换一个输入位置

```python
probe("test_deform_conv_with_multiple_offset_groups", 0)
```

```text
X[flat 0]: 0 -> 1
Y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 1
first [0, 0, 0, 0]: 33.5 -> 34
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_deform_conv_with_multiple_offset_groups](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_deform_conv_with_multiple_offset_groups)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX DeformConv：含 掩码 偏置](/zh/blog/ai-onnx-deform-conv-with-mask-bias/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

分别改动展平索引 9 和 0，两次变化都出现在 `Y` 的 `[0, 0, 0, 0]`。这个位置从原来的 `33.5` 分别变成 `34.5` 和 `34`。一个输出位置可以对多处输入作出反应。

## 思考

在 `test_deform_conv_with_multiple_offset_groups` 里同时改动这两个位置，`[0, 0, 0, 0]` 的变化量能从两次单独实验相加得到吗？
