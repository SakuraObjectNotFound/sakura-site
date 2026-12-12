---
title: "ONNX LayerNormalization：4 维 轴 0"
description: "在 ONNX 17 号算子集中观察层归一化。固定 test_layer_normalization_4d_axis0 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-07-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

轴决定哪些维度共同计算统计量。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `X` 展平后，将索引 60 处的值从 `-0.6724604` 改为 `0.3275396`。输出 `Y` 有 120 个位置的数值发生变化。输出 `Mean` 有 1 个位置的数值发生变化。输出 `InvStdDev` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[2, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `W` | `float32` | `[2, 3, 4, 5]` | `0.3764255, -1.099401, 0.2982382, 1.326386` |
| `B` | `float32` | `[2, 3, 4, 5]` | `-0.637437, -0.3972718, -0.1328806, -0.2977909` |

模型显式指定的属性为 `{"axis": 0}`。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_layer_normalization_4d_axis0", 60)
```

## 输出结果

```text
X[flat 60]: -0.6724604 -> 0.3275396
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 120
first [0, 0, 0, 0]: -0.04985934 -> -0.05147672
Mean: [1, 1, 1, 1] -> [1, 1, 1, 1]
changed = 1
first [0, 0, 0, 0]: 0.1326118 -> 0.1409451
InvStdDev: [1, 1, 1, 1] -> [1, 1, 1, 1]
changed = 1
first [0, 0, 0, 0]: 0.9567863 -> 0.9590514
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_layer_normalization_4d_axis0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_layer_normalization_4d_axis0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX LayerNormalization：4 维 轴 1](/zh/blog/ai-onnx-layer-normalization-4d-axis1/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感
我会先在输出 `Y` 的 `[0, 0, 0, 0]` 设检查点。该位置从 `-0.04985934` 变到 `-0.05147672`，同一输出共有 120 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
保留其他输入，在 `X` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？
