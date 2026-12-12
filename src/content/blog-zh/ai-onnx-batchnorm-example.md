---
title: "ONNX BatchNormalization：按通道归一化的单点扰动"
description: "在 ONNX 15 号算子集中观察按通道归一化。固定 test_batchnorm_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-04-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

通道统计量、缩放系数及偏置都参与输出计算。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `x` 展平后，将索引 60 处的值从 `-0.6724604` 改为 `0.3275396`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[2, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `s` | `float32` | `[3]` | `0.3764255, -1.099401, 0.2982382` |
| `bias` | `float32` | `[3]` | `1.326386, -0.6945679, -0.1496345` |
| `mean` | `float32` | `[3]` | `-0.4351535, 1.849264, 0.6722947` |
| `var` | `float32` | `[3]` | `0.9755215, 0.8558034, 0.01171408` |

该节点没有写入显式属性。可在下面链接的模型文件中核对节点及输入排列。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_batchnorm_example", 60)
```

## 输出结果

```text
x[flat 60]: -0.6724604 -> 0.3275396
y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 1
first [1, 0, 0, 0]: 1.235944 -> 1.617061
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_batchnorm_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_batchnorm_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX BatchNormalization：稳定项 训练 模式](/zh/blog/ai-onnx-batchnorm-epsilon-training-mode/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感
我会先在输出 `y` 的 `[1, 0, 0, 0]` 设检查点。该位置从 `1.235944` 变到 `1.617061`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
保留其他输入，在 `x` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？
