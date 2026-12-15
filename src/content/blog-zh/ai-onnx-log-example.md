---
title: "ONNX Log：自然对数的单点扰动"
description: "改一个，动一个。可它们的下标也一样吗？在 ONNX Log 的 test_log_example 样例里，x 展平后下标 1 处的值从 10 改为 11，其余输入不动。"
pubDate: 2026-02-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

实数有限输出要求先核对输入位于正数域。

把输入 `x` 展平后，将索引 1 处的值从 `10` 改为 `11`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[2]` | `1, 10` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_log_example", 1)
```

## 输出结果

```text
x[flat 1]: 10 -> 11
y: [2] -> [2]
changed = 1
first [1]: 2.302585 -> 2.397895
```

## 换一个输入位置

```python
probe("test_log_example", 0)
```

```text
x[flat 0]: 1 -> 2
y: [2] -> [2]
changed = 1
first [0]: 0 -> 0.6931472
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_log_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_log_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

在 `Log` 的两次实验里，`changed` 都是 1。改输入索引 1，输出 `[1]` 从 `2.302585` 变为 `2.397895`。改索引 0，变化移到了 `[0]`，从 `0` 变为 `0.6931472`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_log_example` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1]` 和 `[0]`？
