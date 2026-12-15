---
title: "ONNX Reshape：扩展维度"
description: "输入这边忙着改数，输出那边全在容差里喝茶。在 ONNX Reshape 的 test_reshape_extended_dims 样例里，data 展平后下标 12 处的值从 0.5680445 改为 1.568045，其余输入不动。"
pubDate: 2026-07-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

合法的目标形状会保留展平后的元素顺序。

把输入 `data` 展平后，将索引 12 处的值从 `0.5680445` 改为 `1.568045`。输出 `reshaped` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[2, 3, 4]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `shape` | `int64` | `[4]` | `2, 3, 2, 2` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reshape_extended_dims", 12)
```

## 输出结果

```text
data[flat 12]: 0.5680445 -> 1.568045
reshaped: [2, 3, 2, 2] -> [2, 3, 2, 2]
changed = 1
first [1, 0, 0, 0]: 0.5680445 -> 1.568045
```

## 换一个输入位置

```python
probe("test_reshape_extended_dims", 0)
```

```text
data[flat 0]: 0.5488135 -> 1.548814
reshaped: [2, 3, 2, 2] -> [2, 3, 2, 2]
changed = 1
first [0, 0, 0, 0]: 0.5488135 -> 1.548814
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_reshape_extended_dims](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reshape_extended_dims)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Reshape：已归约 维度](/zh/blog/ai-onnx-reshape-reduced-dims/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

在 `Reshape` 的两次实验里，`changed` 都是 1。改输入索引 12，输出 `[1, 0, 0, 0]` 从 `0.5680445` 变为 `1.568045`。改索引 0，变化移到了 `[0, 0, 0, 0]`，从 `0.5488135` 变为 `1.548814`。只检查变化数量，坐标写错了也察觉不到。

我还会把 `test_reshape_extended_dims` 和 [`test_reshape_zero_dim`](/zh/blog/ai-onnx-reshape-zero-dim/) 的第一次运行并排看。若只留下输出形状和变化数量，能从记录里认出用的是哪一份输入吗？

## 思考

给 `test_reshape_extended_dims` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 0, 0, 0]` 和 `[0, 0, 0, 0]`？
