---
title: "ONNX Reciprocal：逐元素倒数的单点扰动"
description: "在 ONNX Reciprocal 的 test_reciprocal 样例里，x 展平后下标 30 处的值从 0.7645556 改为 1.764556，其余输入不动。只有一个位置的变化超过了容差。猜猜在哪儿？"
pubDate: 2026-01-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

靠近零的输入会放大局部变化。

把输入 `x` 展平后，将索引 30 处的值从 `0.7645556` 改为 `1.764556`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.048814, 1.215189, 1.102763, 1.044883` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reciprocal", 30)
```

## 输出结果

```text
x[flat 30]: 0.7645556 -> 1.764556
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 1.307949 -> 0.5667149
```

## 换一个输入位置

```python
probe("test_reciprocal", 0)
```

```text
x[flat 0]: 1.048814 -> 2.048814
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 0.9534583 -> 0.4880874
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_reciprocal](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reciprocal)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

在 `Reciprocal` 的两次实验里，`changed` 都是 1。改输入索引 30，输出 `[1, 2, 0]` 从 `1.307949` 变为 `0.5667149`。改索引 0，变化移到了 `[0, 0, 0]`，从 `0.9534583` 变为 `0.4880874`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_reciprocal` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2, 0]` 和 `[0, 0, 0]`？
