---
title: "ONNX ReduceSum：使用默认归约轴 保留归约轴"
description: "只有一个位置的变化超过了容差。猜猜在哪儿？在 ONNX ReduceSum 的 test_reduce_sum_default_axes_keepdims_example 样例里，data 展平后下标 6 处的值从 7 改为 8，其余输入不动。"
pubDate: 2026-09-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

张量布局和归约轴决定每项进入哪个累加结果。

把输入 `data` 展平后，将索引 6 处的值从 `7` 改为 `8`。输出 `reduced` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[3, 2, 2]` | `1, 2, 3, 4` |
| `axes` | `int64` | `[0]` | `[]` |

模型显式指定的属性为 `{"keepdims": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_sum_default_axes_keepdims_example", 6)
```

## 输出结果

```text
data[flat 6]: 7 -> 8
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 1
first [0, 0, 0]: 78 -> 79
```

## 换一个输入位置

```python
probe("test_reduce_sum_default_axes_keepdims_example", 0)
```

```text
data[flat 0]: 1 -> 2
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 1
first [0, 0, 0]: 78 -> 79
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_reduce_sum_default_axes_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_sum_default_axes_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ReduceSum：保留归约轴](/zh/blog/ai-onnx-reduce-sum-keepdims-example/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

分别改动展平索引 6 和 0，两次变化都出现在 `reduced` 的 `[0, 0, 0]`。这个位置从原来的 `78` 分别变成 `79` 和 `79`。一个输出位置可以对多处输入作出反应。

我还会把 `test_reduce_sum_default_axes_keepdims_example` 和 [`test_reduce_l1_default_axes_keepdims_example`](/zh/blog/ai-onnx-reduce-l1-default-axes-keepdims-example/) 的第一次运行并排看。若只留下输出形状和变化数量，能从记录里认出用的是哪一份输入吗？

## 思考

在 `test_reduce_sum_default_axes_keepdims_example` 里同时改动这两个位置，`[0, 0, 0]` 的变化量能从两次单独实验相加得到吗？
