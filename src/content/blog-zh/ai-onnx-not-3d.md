---
title: "ONNX Not：3 维"
description: "在输出里玩找不同，这局只需圈一处。ONNX Not（opset 1，test_not_3d）中，x 展平后下标 30 处的值从 False 改为 True。"
pubDate: 2026-11-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

输出布局保持不变，每个真值反转。

把输入 `x` 展平后，将索引 30 处的值从 `False` 改为 `True`。输出 `not` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `bool` | `[3, 4, 5]` | `True, True, True, True` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_not_3d", 30)
```

## 输出结果

```text
x[flat 30]: False -> True
not: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: True -> False
```

## 换一个输入位置

```python
probe("test_not_3d", 0)
```

```text
x[flat 0]: True -> False
not: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: False -> True
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_not_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_not_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Not：2 维](/zh/blog/ai-onnx-not-2d/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

在 `Not` 的两次实验里，`changed` 都是 1。改输入索引 30，输出 `[1, 2, 0]` 从 `True` 变为 `False`。改索引 0，变化移到了 `[0, 0, 0]`，从 `False` 变为 `True`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_not_3d` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2, 0]` 和 `[0, 0, 0]`？
