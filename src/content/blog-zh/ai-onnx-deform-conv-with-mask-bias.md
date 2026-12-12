---
title: "ONNX DeformConv：含 掩码 偏置"
description: "在 ONNX 22 号算子集中观察可变形卷积。固定 test_deform_conv_with_mask_bias 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-08-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

学到的偏移量会改变卷积核读入的位置。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `X` 展平后，将索引 4 处的值从 `4` 改为 `5`。输出 `Y` 有 4 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 3, 3]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 1, 2, 2]` | `1, 1, 1, 1` |
| `offset` | `float32` | `[1, 8, 2, 2]` | `0.5, 0, 0, 0` |
| `B` | `float32` | `[1]` | `1` |
| `mask` | `float32` | `[1, 4, 2, 2]` | `1, 1, 1, 1` |

模型显式指定的属性为 `{"kernel_shape": [2, 2], "pads": [0, 0, 0, 0]}`。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_deform_conv_with_mask_bias", 4)
```

## 输出结果

```text
X[flat 4]: 4 -> 5
Y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 4
first [0, 0, 0, 0]: 10.5 -> 11.5
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_deform_conv_with_mask_bias](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_deform_conv_with_mask_bias)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX DeformConv：基础输入 可变形 卷积 填充](/zh/blog/ai-onnx-basic-deform-conv-with-padding/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感
我会先在输出 `Y` 的 `[0, 0, 0, 0]` 设检查点。该位置从 `10.5` 变到 `11.5`，同一输出共有 4 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
保留其他输入，在 `X` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？
