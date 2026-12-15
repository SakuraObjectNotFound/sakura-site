---
title: "ONNX CenterCropPad：裁剪 负轴 hwc"
description: "改一个，动一个。可它们的下标也一样吗？ONNX CenterCropPad（opset 18，test_center_crop_pad_crop_negative_axes_hwc）中，x 展平后下标 240 处的值从 -0.637437 改为 0.362563。"
pubDate: 2026-11-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

目标形状改变时，复制区和填充区的分界线也可能移动。

把输入 `x` 展平后，将索引 240 处的值从 `-0.637437` 改为 `0.362563`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[20, 8, 3]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `shape` | `int64` | `[2]` | `10, 9` |

模型显式指定的属性为 `{"axes": [-3, -2]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_center_crop_pad_crop_negative_axes_hwc", 240)
```

## 输出结果

```text
x[flat 240]: -0.637437 -> 0.362563
y: [10, 9, 3] -> [10, 9, 3]
changed = 1
first [5, 0, 0]: -0.637437 -> 0.362563
```

## 换一个输入位置

```python
probe("test_center_crop_pad_crop_negative_axes_hwc", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [10, 9, 3] -> [10, 9, 3]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_center_crop_pad_crop_negative_axes_hwc](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_center_crop_pad_crop_negative_axes_hwc)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX CenterCropPad：裁剪 与 填充](/zh/blog/ai-onnx-center-crop-pad-crop-and-pad/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

每次都重新加载 `CenterCropPad` 的原始输入。改 `x` 的展平索引 240（`-0.637437` 到 `0.362563`），`y` 有 1 项变化。改索引 0（`1.764052` 到 `2.764052`），没有一项变化。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

对照 [`test_center_crop_pad_crop_and_pad`](/zh/blog/ai-onnx-center-crop-pad-crop-and-pad/) 时，我会先核对 `axes`。本例中这一项为 `[-3, -2]`，对照例省略了这一项。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_center_crop_pad_crop_negative_axes_hwc` 中，若把索引 240 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
