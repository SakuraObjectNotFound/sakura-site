---
title: "ONNX Reciprocal：逐元素倒数的单点扰动，输入形状为 [2]"
description: "改一个，动一个。可它们的下标也一样吗？在 ONNX Reciprocal 的 test_reciprocal_example 样例里，x 展平后下标 1 处的值从 2 改为 3，其余输入不动。"
pubDate: 2026-04-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

靠近零的输入会放大局部变化。

把输入 `x` 展平后，将索引 1 处的值从 `2` 改为 `3`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[2]` | `-4, 2` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reciprocal_example", 1)
```

## 输出结果

```text
x[flat 1]: 2 -> 3
y: [2] -> [2]
changed = 1
first [1]: 0.5 -> 0.3333333
```

## 换一个输入位置

```python
probe("test_reciprocal_example", 0)
```

```text
x[flat 0]: -4 -> -3
y: [2] -> [2]
changed = 1
first [0]: -0.25 -> -0.3333333
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_reciprocal_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reciprocal_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Reciprocal：逐元素倒数的单点扰动](/zh/blog/ai-onnx-reciprocal/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

在 `Reciprocal` 的两次实验里，`changed` 都是 1。改输入索引 1，输出 `[1]` 从 `0.5` 变为 `0.3333333`。改索引 0，变化移到了 `[0]`，从 `-0.25` 变为 `-0.3333333`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_reciprocal_example` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1]` 和 `[0]`？
