---
title: "ONNX Unique：长度 1"
description: "把两份输出叠起来，容差之外只亮一个点。在 ONNX Unique 的 test_unique_length_1 样例里，X 展平后下标 0 处的值从 0 改为 1，其余输入不动。"
pubDate: 2026-06-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个值可能改变分组数，也可能改变反向下标和计数。

把输入 `X` 展平后，将索引 0 处的值从 `0` 改为 `1`。输出 `Y` 有 1 个位置的数值发生变化。输出 `indices` 的数值都在允许的误差范围内。输出 `inverse_indices` 的数值都在允许的误差范围内。输出 `counts` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `int64` | `[1]` | `0` |

模型显式指定的属性为 `{"sorted": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_unique_length_1", 0)
```

## 输出结果

```text
X[flat 0]: 0 -> 1
Y: [1] -> [1]
changed = 1
first [0]: 0 -> 1
indices: [1] -> [1]
changed = 0
inverse_indices: [1] -> [1]
changed = 0
counts: [1] -> [1]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_unique_length_1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_unique_length_1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Unique：排序 含 负轴](/zh/blog/ai-onnx-unique-sorted-with-negative-axis/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

我会先在输出 `Y` 的 `[0]` 设检查点。该位置从 `0` 变到 `1`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考

在 `test_unique_length_1` 中，若只替换这个标量或单元素输入的值，保留类型和形状，你会先核对哪一项输出？
