---
title: "ONNX BatchNormalization：训练时设置稳定项"
description: "找不同有点费眼睛，这一轮输出共变了 42 处。ONNX BatchNormalization（opset 15，test_batchnorm_epsilon_training_mode）中，x 展平后下标 60 处的值从 -0.2961004 改为 0.7038996。"
pubDate: 2026-01-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

通道统计量、缩放系数及偏置都参与输出计算。

把输入 `x` 展平后，将索引 60 处的值从 `-0.2961004` 改为 `0.7038996`。输出 `y` 有 40 个位置的数值发生变化。输出 `output_mean` 有 1 个位置的数值发生变化。输出 `output_var` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[2, 3, 4, 5]` | `0.4074618, 1.343954, -0.818221, 0.08270994` |
| `s` | `float32` | `[3]` | `0.7133896, -0.7280577, 0.8395165` |
| `bias` | `float32` | `[3]` | `1.239021, -1.784804, -0.7961859` |
| `mean` | `float32` | `[3]` | `-1.400541, -0.1843506, -1.391193` |
| `var` | `float32` | `[3]` | `0.0446123, 0.7997959, 0.07695644` |

模型显式指定的属性为 `{"epsilon": 0.009999999776482582, "training_mode": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_batchnorm_epsilon_training_mode", 60)
```

## 输出结果

```text
x[flat 60]: -0.2961004 -> 0.7038996
y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 40
first [0, 0, 0, 0]: 1.578124 -> 1.557485
output_mean: [3] -> [3]
changed = 1
first [0]: -1.265391 -> -1.262891
output_var: [3] -> [3]
changed = 1
first [0]: 0.1313822 -> 0.1325844
```

## 换一个输入位置

```python
probe("test_batchnorm_epsilon_training_mode", 0)
```

```text
x[flat 0]: 0.4074618 -> 1.407462
y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 40
first [0, 0, 0, 0]: 1.578124 -> 2.276174
output_mean: [3] -> [3]
changed = 1
first [0]: -1.265391 -> -1.262891
output_var: [3] -> [3]
changed = 1
first [0]: 0.1313822 -> 0.1361022
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_batchnorm_epsilon_training_mode](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_batchnorm_epsilon_training_mode)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

在 `BatchNormalization` 中分别改动 `x` 的展平索引 60 和 0，`y` 各有 40 项变化，最先报告的坐标分别是 `[0, 0, 0, 0]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

对照 [`test_batchnorm_example_training_mode`](/zh/blog/ai-onnx-batchnorm-example-training-mode/) 时，我会先核对 `epsilon`。本例中这一项为 `0.009999999776482582`，对照例省略了这一项。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_batchnorm_epsilon_training_mode` 里，若只记录 `first`，能判断这两组各 40 个位置有多少处重叠吗？还需要保存哪些索引？
