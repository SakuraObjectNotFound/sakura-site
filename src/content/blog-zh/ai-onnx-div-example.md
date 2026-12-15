---
title: "ONNX Div：张量除法的单点扰动"
description: "只有一个位置的变化超过了容差。猜猜在哪儿？ONNX Div（opset 14，test_div_example）中，x 展平后下标 1 处的值从 4 改为 5。"
pubDate: 2026-02-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

操作数类型及除数的取值决定哪些情况需要数值容差。

把输入 `x` 展平后，将索引 1 处的值从 `4` 改为 `5`。输出 `z` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[2]` | `3, 4` |
| `y` | `float32` | `[2]` | `1, 2` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_div_example", 1)
```

## 输出结果

```text
x[flat 1]: 4 -> 5
z: [2] -> [2]
changed = 1
first [1]: 2 -> 2.5
```

## 换一个输入位置

```python
probe("test_div_example", 0)
```

```text
x[flat 0]: 3 -> 4
z: [2] -> [2]
changed = 1
first [0]: 3 -> 4
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_div_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_div_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

在 `Div` 的两次实验里，`changed` 都是 1。改输入索引 1，输出 `[1]` 从 `2` 变为 `2.5`。改索引 0，变化移到了 `[0]`，从 `3` 变为 `4`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_div_example` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1]` 和 `[0]`？
