---
title: "ONNX Range：浮点 类型 正值 增量"
description: "输入只动一格，输出却有 2 处跟着起身。ONNX Range（opset 11，test_range_float_type_positive_delta）中，start 展平后下标 0 处的值从 1 改为 2。"
pubDate: 2026-07-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

改动边界可以同时改变长度和序列内容。

把输入 `start` 展平后，将索引 0 处的值从 `1` 改为 `2`。输出 `output` 有 2 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `start` | `float32` | `[]` | `1` |
| `limit` | `float32` | `[]` | `5` |
| `delta` | `float32` | `[]` | `2` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_range_float_type_positive_delta", 0)
```

## 输出结果

```text
start[flat 0]: 1 -> 2
output: [2] -> [2]
changed = 2
first [0]: 1 -> 2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_range_float_type_positive_delta](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_range_float_type_positive_delta)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Range：int32 类型 负步长](/zh/blog/ai-onnx-range-int32-type-negative-delta/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

我会先在输出 `output` 的 `[0]` 设检查点。该位置从 `1` 变到 `2`，同一输出共有 2 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考

在 `test_range_float_type_positive_delta` 中，若只替换这个标量或单元素输入的值，保留类型和形状，你会先核对哪一项输出？
