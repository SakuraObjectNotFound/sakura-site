---
title: "ONNX Det：nd"
description: "先猜变化会传多远。揭晓答案，输出只动了一处。ONNX Det（opset 22，test_det_nd）中，x 展平后下标 6 处的值从 2 改为 3。"
pubDate: 2026-11-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

单个矩阵元素造成的变化通过余子式与其他元素相联系。

把输入 `x` 展平后，将索引 6 处的值从 `2` 改为 `3`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 2, 2]` | `1, 2, 3, 4` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_det_nd", 6)
```

## 输出结果

```text
x[flat 6]: 2 -> 3
y: [3] -> [3]
changed = 1
first [1]: -3 -> -5
```

## 换一个输入位置

```python
probe("test_det_nd", 0)
```

```text
x[flat 0]: 1 -> 2
y: [3] -> [3]
changed = 1
first [0]: -2 -> 2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_det_nd](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_det_nd)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Det：2 维](/zh/blog/ai-onnx-det-2d/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

在 `Det` 的两次实验里，`changed` 都是 1。改输入索引 6，输出 `[1]` 从 `-3` 变为 `-5`。改索引 0，变化移到了 `[0]`，从 `-2` 变为 `2`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_det_nd` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1]` 和 `[0]`？
