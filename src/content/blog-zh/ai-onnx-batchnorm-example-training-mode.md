---
title: "ONNX BatchNormalization：训练模式下的输出"
description: "ONNX BatchNormalization（opset 15，test_batchnorm_example_training_mode）中，x 展平后下标 60 处的值从 -0.6724604 改为 0.3275396。找不同有点费眼睛，这一轮输出共变了 42 处。"
pubDate: 2026-11-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

通道统计量、缩放系数及偏置都参与输出计算。

把输入 `x` 展平后，将索引 60 处的值从 `-0.6724604` 改为 `0.3275396`。输出 `y` 有 40 个位置的数值发生变化。输出 `output_mean` 有 1 个位置的数值发生变化。输出 `output_var` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[2, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `s` | `float32` | `[3]` | `0.3764255, -1.099401, 0.2982382` |
| `bias` | `float32` | `[3]` | `1.326386, -0.6945679, -0.1496345` |
| `mean` | `float32` | `[3]` | `-0.4351535, 1.849264, 0.6722947` |
| `var` | `float32` | `[3]` | `0.9755215, 0.8558034, 0.01171408` |

模型显式指定的属性为 `{"training_mode": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_batchnorm_example_training_mode", 60)
```

## 输出结果

```text
x[flat 60]: -0.6724604 -> 0.3275396
y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 40
first [0, 0, 0, 0]: 2.004529 -> 2.00017
output_mean: [3] -> [3]
changed = 1
first [0]: -0.38078 -> -0.37828
output_var: [3] -> [3]
changed = 1
first [0]: 0.9624102 -> 0.9609425
```

## 换一个输入位置

```python
probe("test_batchnorm_example_training_mode", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 40
first [0, 0, 0, 0]: 2.004529 -> 2.341448
output_mean: [3] -> [3]
changed = 1
first [0]: -0.38078 -> -0.37828
output_var: [3] -> [3]
changed = 1
first [0]: 0.9624102 -> 0.9731251
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_batchnorm_example_training_mode](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_batchnorm_example_training_mode)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX BatchNormalization：稳定项](/zh/blog/ai-onnx-batchnorm-epsilon/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

在 `BatchNormalization` 中分别改动 `x` 的展平索引 60 和 0，`y` 各有 40 项变化，最先报告的坐标分别是 `[0, 0, 0, 0]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

对照 [`test_batchnorm_epsilon_training_mode`](/zh/blog/ai-onnx-batchnorm-epsilon-training-mode/) 时，我会先核对 `epsilon`。本例省略了这一项，对照例中为 `0.009999999776482582`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_batchnorm_example_training_mode` 里，若只记录 `first`，能判断这两组各 40 个位置有多少处重叠吗？还需要保存哪些索引？
