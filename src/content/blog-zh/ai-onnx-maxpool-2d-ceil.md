---
title: "ONNX MaxPool：2 维 向上取整"
description: "输入这边忙着改数，输出那边全在容差里喝茶。ONNX MaxPool（opset 22，test_maxpool_2d_ceil）中，x 展平后下标 8 处的值从 9 改为 10。"
pubDate: 2026-01-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

值或索引的胜出者更替时，窗口输出才可能变化。

把输入 `x` 展平后，将索引 8 处的值从 `9` 改为 `10`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 4, 4]` | `1, 2, 3, 4` |

模型显式指定的属性为 `{"ceil_mode": 1, "kernel_shape": [3, 3], "strides": [2, 2]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_maxpool_2d_ceil", 8)
```

## 输出结果

```text
x[flat 8]: 9 -> 10
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 0
```

## 换一个输入位置

```python
probe("test_maxpool_2d_ceil", 0)
```

```text
x[flat 0]: 1 -> 2
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_maxpool_2d_ceil](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_maxpool_2d_ceil)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

在 `MaxPool` 中，一次把 `9` 改成 `10`，另一次把 `1` 改成 `2`，`y` 都没有出现超出容差的差异。样本只覆盖了索引 8 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

## 思考

读一遍 `test_maxpool_2d_ceil` 的输入表。想让 `y` 至少有一处可见变化，你会先改哪个值？为什么？
