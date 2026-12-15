---
title: "ONNX AffineGrid：2 维 角点对齐"
description: "一颗石子落下去，输出里数到了 30 处涟漪。在 ONNX AffineGrid 的 test_affine_grid_2d_align_corners 样例里，theta 展平后下标 6 处的值从 0.8357884 改为 1.835788，其余输入不动。"
pubDate: 2026-03-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个变换系数可以移动整行或整列的采样坐标。

把输入 `theta` 展平后，将索引 6 处的值从 `0.8357884` 改为 `1.835788`。输出 `grid` 有 30 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `theta` | `float32` | `[2, 2, 3]` | `1.088944, -3.288047, 5, 2.022325` |
| `size` | `int64` | `[4]` | `2, 3, 5, 6` |

模型显式指定的属性为 `{"align_corners": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_affine_grid_2d_align_corners", 6)
```

## 输出结果

```text
theta[flat 6]: 0.8357884 -> 1.835788
grid: [2, 5, 6, 2] -> [2, 5, 6, 2]
changed = 30
first [1, 0, 0, 0]: 2.218635 -> 1.218634
```

## 换一个输入位置

```python
probe("test_affine_grid_2d_align_corners", 0)
```

```text
theta[flat 0]: 1.088944 -> 2.088944
grid: [2, 5, 6, 2] -> [2, 5, 6, 2]
changed = 30
first [0, 0, 0, 0]: 7.199102 -> 6.199102
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_affine_grid_2d_align_corners](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_affine_grid_2d_align_corners)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

在 `AffineGrid` 中分别改动 `theta` 的展平索引 6 和 0，`grid` 各有 30 项变化，最先报告的坐标分别是 `[1, 0, 0, 0]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

对照 [`test_affine_grid_2d`](/zh/blog/ai-onnx-affine-grid-2d/) 时，我会先核对 `align_corners`。本例中这一项为 `1`，对照例中为 `0`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_affine_grid_2d_align_corners` 里，若只记录 `first`，能判断这两组各 30 个位置有多少处重叠吗？还需要保存哪些索引？
