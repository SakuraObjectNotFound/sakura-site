---
title: "ONNX AveragePool：2 维 向上取整"
description: "只动了一个数，输出却要画 2 个圈才能标完。ONNX AveragePool（opset 22，test_averagepool_2d_ceil）中，x 展平后下标 8 处的值从 9 改为 10。"
pubDate: 2026-03-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

只有覆盖改动位置的窗口会接收这次变化。

把输入 `x` 展平后，将索引 8 处的值从 `9` 改为 `10`。输出 `y` 有 2 个位置的数值发生变化。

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

probe("test_averagepool_2d_ceil", 8)
```

## 输出结果

```text
x[flat 8]: 9 -> 10
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 2
first [0, 0, 0, 0]: 6 -> 6.111111
```

## 换一个输入位置

```python
probe("test_averagepool_2d_ceil", 0)
```

```text
x[flat 0]: 1 -> 2
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 1
first [0, 0, 0, 0]: 6 -> 6.111111
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_averagepool_2d_ceil](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_averagepool_2d_ceil)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX AveragePool：2 维 步幅](/zh/blog/ai-onnx-averagepool-2d-strides/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

每次都重新加载 `AveragePool` 的原始输入。改 `x` 的展平索引 8（`9` 到 `10`），`y` 有 2 项变化。改索引 0（`1` 到 `2`），变化的有 1 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_averagepool_2d_ceil` 中，若把索引 8 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
