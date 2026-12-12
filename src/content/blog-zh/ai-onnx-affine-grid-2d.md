---
title: "ONNX AffineGrid：2 维"
description: "在 ONNX 20 号算子集中观察仿射采样网格。固定 test_affine_grid_2d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-11-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个变换系数可以移动整行或整列的采样坐标。这组输入来自 ONNX 1.18.0 的节点测试。先核对原模型输出与标准张量，再只改第一个输入中的一个值。

把输入 `theta` 展平后，将索引 6 处的值从 `0.8357884` 改为 `1.835788`。输出 `grid` 有 30 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `theta` | `float32` | `[2, 2, 3]` | `1.088944, -3.288047, 5, 2.022325` |
| `size` | `int64` | `[4]` | `2, 3, 5, 6` |

模型显式指定的属性为 `{"align_corners": 0}`。

## 运行实验
在 Python 3.13 环境中安装下面的版本，把[实验脚本](/labs/onnx_lab.py)保存为 `onnx_lab.py`，然后在同一目录运行 Python 代码。测试模型和参照张量随 ONNX 软件包安装。
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_affine_grid_2d", 6)
```

## 输出结果

```text
theta[flat 6]: 0.8357884 -> 1.835788
grid: [2, 5, 6, 2] -> [2, 5, 6, 2]
changed = 30
first [1, 0, 0, 0]: 2.247048 -> 1.413715
```
浮点位置按相对容差 1e-5、绝对容差 1e-6 比较，整数与布尔值逐项精确比较。若形状不同，脚本只列出前后形状。

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_affine_grid_2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_affine_grid_2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX AffineGrid：3 维 角点对齐](/zh/blog/ai-onnx-affine-grid-3d-align-corners/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感
我会先在输出 `grid` 的 `[1, 0, 0, 0]` 设检查点。该位置从 `2.247048` 变到 `1.413715`，同一输出共有 30 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
保留其他输入，在 `theta` 的另一个有效位置作同样改动。你预计哪些输出位置仍会变化，怎样验证这个预期？
