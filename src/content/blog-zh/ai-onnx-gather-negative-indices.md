---
title: "ONNX Gather：负索引"
description: "输入这边忙着改数，输出那边全在容差里喝茶。在 ONNX Gather 的 test_gather_negative_indices 样例里，data 展平后下标 5 处的值从 5 改为 6，其余输入不动。"
pubDate: 2026-03-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

只有索引列表引用某个输入位置时，其变化才有机会到达输出。

把输入 `data` 展平后，将索引 5 处的值从 `5` 改为 `6`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[10]` | `0, 1, 2, 3` |
| `indices` | `int64` | `[3]` | `0, -9, -10` |

模型显式指定的属性为 `{"axis": 0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gather_negative_indices", 5)
```

## 输出结果

```text
data[flat 5]: 5 -> 6
y: [3] -> [3]
changed = 0
```

## 换一个输入位置

```python
probe("test_gather_negative_indices", 0)
```

```text
data[flat 0]: 0 -> 1
y: [3] -> [3]
changed = 2
first [0]: 0 -> 1
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gather_negative_indices](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gather_negative_indices)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

每次都重新加载 `Gather` 的原始输入。改 `data` 的展平索引 5（`5` 到 `6`），`y` 没有一项变化。改索引 0（`0` 到 `1`），变化的有 2 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_gather_negative_indices` 中，若把索引 5 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
