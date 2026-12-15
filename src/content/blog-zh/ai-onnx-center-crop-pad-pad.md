---
title: "ONNX CenterCropPad：填充"
description: "谁跟着变了？逐项点名，输出里只有一个位置应声。在 ONNX CenterCropPad 的 test_center_crop_pad_pad 样例里，x 展平后下标 105 处的值从 1.943621 改为 2.943621，其余输入不动。"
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

## 换一个输入位置

```python
probe("test_center_crop_pad_pad", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [20, 10, 3] -> [20, 10, 3]
changed = 1
first [5, 1, 0]: 1.764052 -> 2.764052
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_center_crop_pad_pad](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_center_crop_pad_pad)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX CenterCropPad：裁剪 轴组 hwc](/zh/blog/ai-onnx-center-crop-pad-crop-axes-hwc/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

在 `CenterCropPad` 的两次实验里，`changed` 都是 1。改输入索引 105，输出 `[10, 1, 0]` 从 `1.943621` 变为 `2.943621`。改索引 0，变化移到了 `[5, 1, 0]`，从 `1.764052` 变为 `2.764052`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_center_crop_pad_pad` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[10, 1, 0]` 和 `[5, 1, 0]`？
