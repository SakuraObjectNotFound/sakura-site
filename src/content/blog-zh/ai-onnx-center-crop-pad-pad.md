---
title: "ONNX CenterCropPad：填充"
description: "在 ONNX 18 号算子集中观察居中裁剪与填充。固定 test_center_crop_pad_pad 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-09-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

目标形状改变时，复制区和填充区的分界线也可能移动。

把输入 `x` 展平后，将索引 105 处的值从 `1.943621` 改为 `2.943621`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[10, 7, 3]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `shape` | `int64` | `[3]` | `20, 10, 3` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_center_crop_pad_pad", 105)
```

## 输出结果

```text
x[flat 105]: 1.943621 -> 2.943621
y: [20, 10, 3] -> [20, 10, 3]
changed = 1
first [10, 1, 0]: 1.943621 -> 2.943621
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_center_crop_pad_pad](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_center_crop_pad_pad)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX CenterCropPad：裁剪 轴组 hwc](/zh/blog/ai-onnx-center-crop-pad-crop-axes-hwc/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感
我会先在输出 `y` 的 `[10, 1, 0]` 设检查点。该位置从 `1.943621` 变到 `2.943621`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`y` 有 599 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
