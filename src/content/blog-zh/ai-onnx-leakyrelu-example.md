---
title: "ONNX LeakyRelu：带负斜率的整流的单点扰动"
description: "在 ONNX LeakyRelu 的 test_leakyrelu_example 样例里，x 展平后下标 1 处的值从 0 改为 1，其余输入不动。只有一个位置的变化超过了容差。猜猜在哪儿？"
pubDate: 2026-06-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

比较负数激活时要检查部署模型使用的 alpha。

把输入 `x` 展平后，将索引 1 处的值从 `0` 改为 `1`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-1, 0, 1` |

模型显式指定的属性为 `{"alpha": 0.10000000149011612}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_leakyrelu_example", 1)
```

## 输出结果

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 1
first [1]: 0 -> 1
```

## 换一个输入位置

```python
probe("test_leakyrelu_example", 0)
```

```text
x[flat 0]: -1 -> 0
y: [3] -> [3]
changed = 1
first [0]: -0.1 -> 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_leakyrelu_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_leakyrelu_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

在 `LeakyRelu` 的两次实验里，`changed` 都是 1。改输入索引 1，输出 `[1]` 从 `0` 变为 `1`。改索引 0，变化移到了 `[0]`，从 `-0.1` 变为 `0`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_leakyrelu_example` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1]` 和 `[0]`？
