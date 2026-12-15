---
title: "ONNX ReduceMean：使用默认归约轴 保留归约轴"
description: "在 ONNX ReduceMean 的 test_reduce_mean_default_axes_keepdims_example 样例里，data 展平后下标 6 处的值从 40 改为 41，其余输入不动。改一个，动一个。可它们的下标也一样吗？"
pubDate: 2026-10-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

每组包含多少元素决定单个变化被摊薄多少。

把输入 `data` 展平后，将索引 6 处的值从 `40` 改为 `41`。输出 `reduced` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[3, 2, 2]` | `5, 1, 20, 2` |
| `axes` | `int64` | `[0]` | `[]` |

模型显式指定的属性为 `{"keepdims": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_mean_default_axes_keepdims_example", 6)
```

## 输出结果

```text
data[flat 6]: 40 -> 41
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 1
first [0, 0, 0]: 18.25 -> 18.33333
```

## 换一个输入位置

```python
probe("test_reduce_mean_default_axes_keepdims_example", 0)
```

```text
data[flat 0]: 5 -> 6
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 1
first [0, 0, 0]: 18.25 -> 18.33333
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_reduce_mean_default_axes_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_mean_default_axes_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ReduceMean：保留归约轴](/zh/blog/ai-onnx-reduce-mean-keepdims-example/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

分别改动展平索引 6 和 0，两次变化都出现在 `reduced` 的 `[0, 0, 0]`。这个位置从原来的 `18.25` 分别变成 `18.33333` 和 `18.33333`。一个输出位置可以对多处输入作出反应。

## 思考

在 `test_reduce_mean_default_axes_keepdims_example` 里同时改动这两个位置，`[0, 0, 0]` 的变化量能从两次单独实验相加得到吗？
