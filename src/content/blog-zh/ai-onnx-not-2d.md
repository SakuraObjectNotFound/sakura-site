---
title: "ONNX Not：2 维"
description: "ONNX Not（opset 1，test_not_2d）中，x 展平后下标 6 处的值从 True 改为 False。把两份输出叠起来，容差之外只亮一个点。"
pubDate: 2026-05-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

输出布局保持不变，每个真值反转。

把输入 `x` 展平后，将索引 6 处的值从 `True` 改为 `False`。输出 `not` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `bool` | `[3, 4]` | `True, True, True, True` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_not_2d", 6)
```

## 输出结果

```text
x[flat 6]: True -> False
not: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: False -> True
```

## 换一个输入位置

```python
probe("test_not_2d", 0)
```

```text
x[flat 0]: True -> False
not: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: False -> True
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_not_2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_not_2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Not：4 维](/zh/blog/ai-onnx-not-4d/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

在 `Not` 的两次实验里，`changed` 都是 1。改输入索引 6，输出 `[1, 2]` 从 `False` 变为 `True`。改索引 0，变化移到了 `[0, 0]`，从 `False` 变为 `True`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_not_2d` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2]` 和 `[0, 0]`？
