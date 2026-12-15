---
title: "ONNX Asinh：反双曲正弦的单点扰动"
description: "只有一个位置的变化超过了容差。猜猜在哪儿？ONNX Asinh（opset 22，test_asinh_example）中，x 展平后下标 1 处的值从 0 改为 1。"
pubDate: 2026-09-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

变换后负输入仍保留负号。

把输入 `x` 展平后，将索引 1 处的值从 `0` 改为 `1`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-1, 0, 1` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_asinh_example", 1)
```

## 输出结果

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 1
first [1]: 0 -> 0.8813736
```

## 换一个输入位置

```python
probe("test_asinh_example", 0)
```

```text
x[flat 0]: -1 -> 0
y: [3] -> [3]
changed = 1
first [0]: -0.8813736 -> 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_asinh_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_asinh_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

在 `Asinh` 的两次实验里，`changed` 都是 1。改输入索引 1，输出 `[1]` 从 `0` 变为 `0.8813736`。改索引 0，变化移到了 `[0]`，从 `-0.8813736` 变为 `0`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_asinh_example` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1]` 和 `[0]`？
