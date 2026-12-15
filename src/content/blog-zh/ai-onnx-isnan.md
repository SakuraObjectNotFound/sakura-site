---
title: "ONNX IsNaN：非数值识别的单点扰动"
description: "ONNX IsNaN（opset 20，test_isnan）中，x 展平后下标 3 处的值从 2.8 改为 3.8。给输入留个记号，输出端却找不到超出容差的痕迹。"
pubDate: 2026-06-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

对有限值的改动可以让整个 NaN 掩码保持不变。

把输入 `x` 展平后，将索引 3 处的值从 `2.8` 改为 `3.8`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[6]` | `-1.2, nan, inf, 2.8` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_isnan", 3)
```

## 输出结果

```text
x[flat 3]: 2.8 -> 3.8
y: [6] -> [6]
changed = 0
```

## 换一个输入位置

```python
probe("test_isnan", 0)
```

```text
x[flat 0]: -1.2 -> -0.2
y: [6] -> [6]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_isnan](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_isnan)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

在 `IsNaN` 中，一次把 `2.8` 改成 `3.8`，另一次把 `-1.2` 改成 `-0.2`，`y` 都没有出现超出容差的差异。样本只覆盖了索引 3 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

## 思考

读一遍 `test_isnan` 的输入表。想让 `y` 至少有一处可见变化，你会先改哪个值？为什么？
