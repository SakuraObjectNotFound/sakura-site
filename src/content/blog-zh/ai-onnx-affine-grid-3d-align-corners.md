---
title: "ONNX AffineGrid：3 维 角点对齐"
description: "在 ONNX AffineGrid 的 test_affine_grid_3d_align_corners 样例里，theta 展平后下标 12 处的值从 -0.3555256 改为 0.6444744，其余输入不动。这次有连锁反应，120 个输出位置的差异越过了容差。"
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

## 换一个输入位置

```python
probe("test_affine_grid_3d_align_corners", 0)
```

```text
theta[flat 0]: 2.683073 -> 3.683073
grid: [2, 4, 5, 6, 3] -> [2, 4, 5, 6, 3]
changed = 120
first [0, 0, 0, 0, 0]: 2.892966 -> 1.892966
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_affine_grid_3d_align_corners](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_affine_grid_3d_align_corners)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX AffineGrid：2 维 角点对齐](/zh/blog/ai-onnx-affine-grid-2d-align-corners/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

在 `AffineGrid` 中分别改动 `theta` 的展平索引 12 和 0，`grid` 各有 120 项变化，最先报告的坐标分别是 `[1, 0, 0, 0, 0]` 和 `[0, 0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

对照 [`test_affine_grid_3d`](/zh/blog/ai-onnx-affine-grid-3d/) 时，我会先核对 `align_corners`。本例中这一项为 `1`，对照例中为 `0`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_affine_grid_3d_align_corners` 里，若只记录 `first`，能判断这两组各 120 个位置有多少处重叠吗？还需要保存哪些索引？
