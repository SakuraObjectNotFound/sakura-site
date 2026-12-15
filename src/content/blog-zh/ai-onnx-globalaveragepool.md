---
title: "ONNX GlobalAveragePool：全局平均池化的单点扰动"
description: "谁跟着变了？逐项点名，输出里只有一个位置应声。ONNX GlobalAveragePool（opset 22，test_globalaveragepool）中，x 展平后下标 37 处的值从 1.20238 改为 2.20238。"
pubDate: 2026-03-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

单点变化会分摊到同一通道的多个空间位置上。

把输入 `x` 展平后，将索引 37 处的值从 `1.20238` 改为 `2.20238`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 5, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_globalaveragepool", 37)
```

## 输出结果

```text
x[flat 37]: 1.20238 -> 2.20238
y: [1, 3, 1, 1] -> [1, 3, 1, 1]
changed = 1
first [0, 1, 0, 0]: -0.1940553 -> -0.1540553
```

## 换一个输入位置

```python
probe("test_globalaveragepool", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [1, 3, 1, 1] -> [1, 3, 1, 1]
changed = 1
first [0, 0, 0, 0]: 0.4751739 -> 0.5151739
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_globalaveragepool](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_globalaveragepool)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

在 `GlobalAveragePool` 的两次实验里，`changed` 都是 1。改输入索引 37，输出 `[0, 1, 0, 0]` 从 `-0.1940553` 变为 `-0.1540553`。改索引 0，变化移到了 `[0, 0, 0, 0]`，从 `0.4751739` 变为 `0.5151739`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_globalaveragepool` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[0, 1, 0, 0]` 和 `[0, 0, 0, 0]`？
