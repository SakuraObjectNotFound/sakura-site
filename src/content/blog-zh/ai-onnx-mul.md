---
title: "ONNX Mul：逐元素乘法的单点扰动，输入形状为 [3, 4, 5]"
description: "改一个，动一个。可它们的下标也一样吗？在 ONNX Mul 的 test_mul 样例里，x 展平后下标 30 处的值从 0.1549474 改为 1.154947，其余输入不动。"
pubDate: 2026-06-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

另一个操作数为零时，可以掩盖这里的输入变化。

把输入 `x` 展平后，将索引 30 处的值从 `0.1549474` 改为 `1.154947`。输出 `z` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `y` | `float32` | `[3, 4, 5]` | `-0.6724604, -0.3595532, -0.8131463, -1.726283` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_mul", 30)
```

## 输出结果

```text
x[flat 30]: 0.1549474 -> 1.154947
z: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: -0.06247123 -> -0.4656481
```

## 换一个输入位置

```python
probe("test_mul", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
z: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: -1.186255 -> -1.858716
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_mul](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_mul)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Mul：逐元素乘法的单点扰动](/zh/blog/ai-onnx-mul-example/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

在 `Mul` 的两次实验里，`changed` 都是 1。改输入索引 30，输出 `[1, 2, 0]` 从 `-0.06247123` 变为 `-0.4656481`。改索引 0，变化移到了 `[0, 0, 0]`，从 `-1.186255` 变为 `-1.858716`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_mul` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2, 0]` 和 `[0, 0, 0]`？
