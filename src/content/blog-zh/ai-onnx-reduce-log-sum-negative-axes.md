---
title: "ONNX ReduceLogSum：负轴"
description: "ONNX ReduceLogSum（opset 18，test_reduce_log_sum_negative_axes）中，data 展平后下标 30 处的值从 0.2645556 改为 1.264556。只有一个位置的变化超过了容差。猜猜在哪儿？"
pubDate: 2026-09-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

沿指定轴求和之后才取对数。

把输入 `data` 展平后，将索引 30 处的值从 `0.2645556` 改为 `1.264556`。输出 `reduced` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `axes` | `int64` | `[1]` | `-2` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_log_sum_negative_axes", 30)
```

## 输出结果

```text
data[flat 30]: 0.2645556 -> 1.264556
reduced: [3, 1, 5] -> [3, 1, 5]
changed = 1
first [1, 0, 0]: 0.9165829 -> 1.252972
```

## 换一个输入位置

```python
probe("test_reduce_log_sum_negative_axes", 0)
```

```text
data[flat 0]: 0.5488135 -> 1.548814
reduced: [3, 1, 5] -> [3, 1, 5]
changed = 1
first [0, 0, 0]: 0.7292678 -> 1.122837
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_reduce_log_sum_negative_axes](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_log_sum_negative_axes)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ReduceLogSum：升序 轴组](/zh/blog/ai-onnx-reduce-log-sum-asc-axes/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

在 `ReduceLogSum` 的两次实验里，`changed` 都是 1。改输入索引 30，输出 `[1, 0, 0]` 从 `0.9165829` 变为 `1.252972`。改索引 0，变化移到了 `[0, 0, 0]`，从 `0.7292678` 变为 `1.122837`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_reduce_log_sum_negative_axes` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 0, 0]` 和 `[0, 0, 0]`？
