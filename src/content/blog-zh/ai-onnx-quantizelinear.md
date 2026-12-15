---
title: "ONNX QuantizeLinear：线性量化的单点扰动"
description: "ONNX QuantizeLinear（opset 23，test_quantizelinear）中，x 展平后下标 3 处的值从 1000 改为 1001。先别怀疑没按保存，差异确实全在容差以内。"
pubDate: 2026-05-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

尺度和零点将一段连续范围映射到离散编码。

把输入 `x` 展平后，将索引 3 处的值从 `1000` 改为 `1001`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[6]` | `0, 2, 3, 1000` |
| `y_scale` | `float32` | `[]` | `2` |
| `y_zero_point` | `uint8` | `[]` | `128` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_quantizelinear", 3)
```

## 输出结果

```text
x[flat 3]: 1000 -> 1001
y: [6] -> [6]
changed = 0
```

## 换一个输入位置

```python
probe("test_quantizelinear", 0)
```

```text
x[flat 0]: 0 -> 1
y: [6] -> [6]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_quantizelinear](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_quantizelinear)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX QuantizeLinear：分块 非对称](/zh/blog/ai-onnx-quantizelinear-blocked-asymmetric/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

在 `QuantizeLinear` 中，一次把 `1000` 改成 `1001`，另一次把 `0` 改成 `1`，`y` 都没有出现超出容差的差异。样本只覆盖了索引 3 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

## 思考

读一遍 `test_quantizelinear` 的输入表。想让 `y` 至少有一处可见变化，你会先改哪个值？为什么？
