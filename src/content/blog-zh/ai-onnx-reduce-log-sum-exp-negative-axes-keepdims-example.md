---
title: "ONNX ReduceLogSumExp：沿负轴归约并保留维度"
description: "在 ONNX ReduceLogSumExp 的 test_reduce_log_sum_exp_negative_axes_keepdims_example 样例里，data 展平后下标 6 处的值从 40 改为 41，其余输入不动。输入换了个数，输出也恰好只换了一个。巧合吗？"
pubDate: 2026-10-27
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
| `axes` | `int64` | `[1]` | `-2` |

模型显式指定的属性为 `{"keepdims": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_log_sum_exp_negative_axes_keepdims_example", 6)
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
probe("test_reduce_log_sum_exp_negative_axes_keepdims_example", 0)
```

```text
data[flat 0]: 5 -> 6
reduced: [3, 1, 2] -> [3, 1, 2]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_reduce_log_sum_exp_negative_axes_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_log_sum_exp_negative_axes_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ReduceLogSumExp：移除归约轴](/zh/blog/ai-onnx-reduce-log-sum-exp-do-not-keepdims-example/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

每次都重新加载 `ReduceLogSumExp` 的原始输入。改 `data` 的展平索引 6（`40` 到 `41`），`reduced` 有 1 项变化。改索引 0（`5` 到 `6`），没有一项变化。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

对照 [`test_reduce_log_sum_exp_do_not_keepdims_example`](/zh/blog/ai-onnx-reduce-log-sum-exp-do-not-keepdims-example/) 时，我会先核对 `keepdims`。本例中这一项为 `1`，对照例中为 `0`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_reduce_log_sum_exp_negative_axes_keepdims_example` 中，若把索引 6 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
