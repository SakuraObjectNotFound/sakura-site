---
title: "ONNX Conv：自动填充以保持尺寸"
description: "在 ONNX Conv 的 test_conv_with_autopad_same 样例里，x 展平后下标 12 处的值从 12 改为 13，其余输入不动。只有一个位置的变化超过了容差。猜猜在哪儿？"
pubDate: 2026-04-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个输入位置可能落在多个输出的感受野中。

把输入 `x` 展平后，将索引 12 处的值从 `12` 改为 `13`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 5, 5]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 1, 3, 3]` | `1, 1, 1, 1` |

模型显式指定的属性为 `{"auto_pad": "SAME_LOWER", "kernel_shape": [3, 3], "strides": [2, 2]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_conv_with_autopad_same", 12)
```

## 输出结果

```text
x[flat 12]: 12 -> 13
y: [1, 1, 3, 3] -> [1, 1, 3, 3]
changed = 1
first [0, 0, 1, 1]: 108 -> 109
```

## 换一个输入位置

```python
probe("test_conv_with_autopad_same", 0)
```

```text
x[flat 0]: 0 -> 1
y: [1, 1, 3, 3] -> [1, 1, 3, 3]
changed = 1
first [0, 0, 0, 0]: 12 -> 13
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_conv_with_autopad_same](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_conv_with_autopad_same)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

在 `Conv` 的两次实验里，`changed` 都是 1。改输入索引 12，输出 `[0, 0, 1, 1]` 从 `108` 变为 `109`。改索引 0，变化移到了 `[0, 0, 0, 0]`，从 `12` 变为 `13`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_conv_with_autopad_same` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[0, 0, 1, 1]` 和 `[0, 0, 0, 0]`？
