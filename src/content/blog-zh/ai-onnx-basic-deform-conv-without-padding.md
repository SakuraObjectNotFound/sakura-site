---
title: "ONNX DeformConv：基础输入 可变形 卷积 不填充"
description: "在 ONNX 22 号算子集中观察可变形卷积。固定 test_basic_deform_conv_without_padding 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-04-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

学到的偏移量会改变卷积核读入的位置。

把输入 `X` 展平后，将索引 4 处的值从 `4` 改为 `5`。输出 `Y_without_padding` 有 4 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 3, 3]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 1, 2, 2]` | `1, 1, 1, 1` |
| `offset_without_padding` | `float32` | `[1, 8, 2, 2]` | `0.5, 0, 0, 0` |

模型显式指定的属性为 `{"kernel_shape": [2, 2], "pads": [0, 0, 0, 0]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_basic_deform_conv_without_padding", 4)
```

## 输出结果

```text
X[flat 4]: 4 -> 5
Y_without_padding: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 4
first [0, 0, 0, 0]: 9.5 -> 10.5
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_basic_deform_conv_without_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_basic_deform_conv_without_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感
我会先在输出 `Y_without_padding` 的 `[0, 0, 0, 0]` 设检查点。该位置从 `9.5` 变到 `10.5`，同一输出共有 4 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
这次 `Y_without_padding` 的全部 4 个值都变了。换一个输入值后，这个结论还成立吗？试着找出一个反例。
