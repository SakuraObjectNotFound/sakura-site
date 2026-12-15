---
title: "ONNX ReduceLogSumExp：使用默认归约轴 保留归约轴"
description: "输入这边忙着改数，输出那边全在容差里喝茶。在 ONNX ReduceLogSumExp 的 test_reduce_log_sum_exp_default_axes_keepdims_example 样例里，data 展平后下标 6 处的值从 40 改为 41，其余输入不动。"
pubDate: 2026-11-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

较大的项可能主导整组的结果。

把输入 `data` 展平后，将索引 6 处的值从 `40` 改为 `41`。输出 `reduced` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float64` | `[3, 2, 2]` | `5, 1, 20, 2` |
| `axes` | `int64` | `[0]` | `[]` |

模型显式指定的属性为 `{"keepdims": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_log_sum_exp_default_axes_keepdims_example", 6)
```

## 输出结果

```text
data[flat 6]: 40 -> 41
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 0
```

## 换一个输入位置

```python
probe("test_reduce_log_sum_exp_default_axes_keepdims_example", 0)
```

```text
data[flat 0]: 5 -> 6
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_reduce_log_sum_exp_default_axes_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_log_sum_exp_default_axes_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ReduceLogSumExp：负轴 保留归约轴](/zh/blog/ai-onnx-reduce-log-sum-exp-negative-axes-keepdims-example/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

在 `ReduceLogSumExp` 中，一次把 `40` 改成 `41`，另一次把 `5` 改成 `6`，`reduced` 都没有出现超出容差的差异。样本只覆盖了索引 6 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

## 思考

读一遍 `test_reduce_log_sum_exp_default_axes_keepdims_example` 的输入表。想让 `reduced` 至少有一处可见变化，你会先改哪个值？为什么？
