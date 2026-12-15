---
title: "ONNX AveragePool：2 维 膨胀率"
description: "只有一个位置的变化超过了容差。猜猜在哪儿？ONNX AveragePool（opset 22，test_averagepool_2d_dilations）中，x 展平后下标 8 处的值从 9 改为 10。"
pubDate: 2026-12-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

只有覆盖改动位置的窗口会接收这次变化。

把输入 `x` 展平后，将索引 8 处的值从 `9` 改为 `10`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 4, 4]` | `1, 2, 3, 4` |

模型显式指定的属性为 `{"ceil_mode": 1, "dilations": [2, 2], "kernel_shape": [2, 2], "strides": [1, 1]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_averagepool_2d_dilations", 8)
```

## 输出结果

```text
x[flat 8]: 9 -> 10
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 1
first [0, 0, 0, 0]: 6 -> 6.25
```

## 换一个输入位置

```python
probe("test_averagepool_2d_dilations", 0)
```

```text
x[flat 0]: 1 -> 2
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 1
first [0, 0, 0, 0]: 6 -> 6.25
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_averagepool_2d_dilations](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_averagepool_2d_dilations)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX AveragePool：2 维 填充](/zh/blog/ai-onnx-averagepool-2d-pads/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

分别改动展平索引 8 和 0，两次变化都出现在 `y` 的 `[0, 0, 0, 0]`。这个位置从原来的 `6` 分别变成 `6.25` 和 `6.25`。一个输出位置可以对多处输入作出反应。

## 思考

在 `test_averagepool_2d_dilations` 里同时改动这两个位置，`[0, 0, 0, 0]` 的变化量能从两次单独实验相加得到吗？
