---
title: "ONNX Range：int32 类型 负步长"
description: "一处小改动，在输出端收到了 2 份回信。在 ONNX Range 的 test_range_int32_type_negative_delta 样例里，start 展平后下标 0 处的值从 10 改为 11，其余输入不动。"
pubDate: 2026-06-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

改动边界可以同时改变长度和序列内容。

把输入 `start` 展平后，将索引 0 处的值从 `10` 改为 `11`。输出 `output` 有 2 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `start` | `int32` | `[]` | `10` |
| `limit` | `int32` | `[]` | `6` |
| `delta` | `int32` | `[]` | `-3` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_range_int32_type_negative_delta", 0)
```

## 输出结果

```text
start[flat 0]: 10 -> 11
output: [2] -> [2]
changed = 2
first [0]: 10 -> 11
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_range_int32_type_negative_delta](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_range_int32_type_negative_delta)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

我会先在输出 `output` 的 `[0]` 设检查点。该位置从 `10` 变到 `11`，同一输出共有 2 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考

在 `test_range_int32_type_negative_delta` 中，若只替换这个标量或单元素输入的值，保留类型和形状，你会先核对哪一项输出？
