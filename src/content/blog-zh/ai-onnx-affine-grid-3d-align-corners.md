---
title: "ONNX AffineGrid：3 维 角点对齐"
description: "在 ONNX 20 号算子集中观察仿射采样网格。固定 test_affine_grid_3d_align_corners 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-04-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个变换系数可以移动整行或整列的采样坐标。

把输入 `theta` 展平后，将索引 12 处的值从 `-0.3555256` 改为 `0.6444744`。输出 `grid` 有 120 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `theta` | `float32` | `[2, 3, 4]` | `2.683073, -0.7943316, 0.2182922, 5` |
| `size` | `int64` | `[5]` | `2, 3, 4, 5` |

模型显式指定的属性为 `{"align_corners": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_affine_grid_3d_align_corners", 12)
```

## 输出结果

```text
theta[flat 12]: -0.3555256 -> 0.6444744
grid: [2, 4, 5, 6, 3] -> [2, 4, 5, 6, 3]
changed = 120
first [1, 0, 0, 0, 0]: 0.4515836 -> -0.5484164
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_affine_grid_3d_align_corners](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_affine_grid_3d_align_corners)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX AffineGrid：2 维 角点对齐](/zh/blog/ai-onnx-affine-grid-2d-align-corners/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感
我会先在输出 `grid` 的 `[1, 0, 0, 0, 0]` 设检查点。该位置从 `0.4515836` 变到 `-0.5484164`，同一输出共有 120 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`grid` 有 600 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
