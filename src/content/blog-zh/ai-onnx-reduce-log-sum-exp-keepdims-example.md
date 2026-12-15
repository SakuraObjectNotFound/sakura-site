---
title: "ONNX ReduceLogSumExp：保留归约轴"
description: "先猜变化会传多远。揭晓答案，输出只动了一处。ONNX ReduceLogSumExp（opset 18，test_reduce_log_sum_exp_keepdims_example）中，data 展平后下标 6 处的值从 40 改为 41。"
pubDate: 2026-03-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

较大的项可能主导整组的结果。

把输入 `data` 展平后，将索引 6 处的值从 `40` 改为 `41`。输出 `reduced` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float64` | `[3, 2, 2]` | `5, 1, 20, 2` |
| `axes` | `int64` | `[1]` | `1` |

模型显式指定的属性为 `{"keepdims": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_log_sum_exp_keepdims_example", 6)
```

## 输出结果

```text
data[flat 6]: 40 -> 41
reduced: [3, 1, 2] -> [3, 1, 2]
changed = 1
first [1, 0, 0]: 40.00005 -> 41.00002
```

## 换一个输入位置

```python
probe("test_reduce_log_sum_exp_keepdims_example", 0)
```

```text
data[flat 0]: 5 -> 6
reduced: [3, 1, 2] -> [3, 1, 2]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_reduce_log_sum_exp_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_log_sum_exp_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

每次都重新加载 `ReduceLogSumExp` 的原始输入。改 `data` 的展平索引 6（`40` 到 `41`），`reduced` 有 1 项变化。改索引 0（`5` 到 `6`），没有一项变化。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

我还会把 `test_reduce_log_sum_exp_keepdims_example` 和 [`test_reduce_log_sum_exp_negative_axes_keepdims_example`](/zh/blog/ai-onnx-reduce-log-sum-exp-negative-axes-keepdims-example/) 的第一次运行并排看。若只留下输出形状和变化数量，能从记录里认出用的是哪一份输入吗？

## 思考

在 `test_reduce_log_sum_exp_keepdims_example` 中，若把索引 6 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
