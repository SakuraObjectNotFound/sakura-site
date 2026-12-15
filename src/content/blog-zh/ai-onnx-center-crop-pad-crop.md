---
title: "ONNX CenterCropPad：裁剪"
description: "ONNX CenterCropPad（opset 18，test_center_crop_pad_crop）中，x 展平后下标 300 处的值从 -1.306527 改为 -0.3065269。数值侦探这次空手而归，逐项检查也没有差异越过容差。"
pubDate: 2026-01-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

目标形状改变时，复制区和填充区的分界线也可能移动。

把输入 `x` 展平后，将索引 300 处的值从 `-1.306527` 改为 `-0.3065269`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[20, 10, 3]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `shape` | `int64` | `[3]` | `10, 7, 3` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_center_crop_pad_crop", 300)
```

## 输出结果

```text
x[flat 300]: -1.306527 -> -0.3065269
y: [10, 7, 3] -> [10, 7, 3]
changed = 0
```

## 换一个输入位置

```python
probe("test_center_crop_pad_crop", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [10, 7, 3] -> [10, 7, 3]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_center_crop_pad_crop](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_center_crop_pad_crop)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

在 `CenterCropPad` 中，一次把 `-1.306527` 改成 `-0.3065269`，另一次把 `1.764052` 改成 `2.764052`，`y` 都没有出现超出容差的差异。样本只覆盖了索引 300 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

## 思考

读一遍 `test_center_crop_pad_crop` 的输入表。想让 `y` 至少有一处可见变化，你会先改哪个值？为什么？
