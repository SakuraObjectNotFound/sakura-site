---
title: "ONNX Adam：一阶和二阶矩更新的单点扰动"
description: "在 ONNX 1 号算子集中观察一阶和二阶矩更新。固定 test_adam 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-11-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

续训时要同时核对权重和更新后的一阶、二阶矩。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `R` 展平后，将索引 0 处的值从 `0.1` 改为 `1.1`。输出 `X_new` 有 2 个位置的数值发生变化。输出 `V_new` 的数值都在允许的误差范围内。输出 `H_new` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `R` | `float32` | `[]` | `0.1` |
| `T` | `int64` | `[]` | `0` |
| `X` | `float32` | `[2]` | `1.2, 2.8` |
| `G` | `float32` | `[2]` | `-0.94, -2.5` |
| `V` | `float32` | `[2]` | `1.7, 3.6` |
| `H` | `float32` | `[2]` | `0.1, 0.1` |

模型显式指定的属性为 `{"alpha": 0.949999988079071, "beta": 0.10000000149011612, "epsilon": 1.0000000116860974e-07, "norm_coefficient": 0.0010000000474974513}`。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_adam", 0)
```

## 输出结果

```text
R[flat 0]: 0.1 -> 1.1
X_new: [2] -> [2]
changed = 2
first [0]: 1.025036 -> -0.7246003
V_new: [2] -> [2]
changed = 0
H_new: [2] -> [2]
changed = 0
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_adam](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_adam)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感
我会先在输出 `X_new` 的 `[0]` 设检查点。该位置从 `1.025036` 变到 `-0.7246003`，同一输出共有 2 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
这个输入只有一个位置。若保持类型和形状、改用另一个有效取值，哪一种输出最值得先检查？
