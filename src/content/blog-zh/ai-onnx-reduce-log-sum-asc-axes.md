---
title: "ONNX ReduceLogSum：按升序传入归约轴"
description: "先猜变化会传多远。揭晓答案，输出只动了一处。ONNX ReduceLogSum（opset 18，test_reduce_log_sum_asc_axes）中，data 展平后下标 30 处的值从 0.3185689 改为 1.318569。"
pubDate: 2026-05-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

沿指定轴求和之后才取对数。

把输入 `data` 展平后，将索引 30 处的值从 `0.3185689` 改为 `1.318569`。输出 `reduced` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[3, 4, 5]` | `0.1589696, 0.1103751, 0.6563296, 0.138183` |
| `axes` | `int64` | `[2]` | `0, 1` |

模型显式指定的属性为 `{"keepdims": 0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_log_sum_asc_axes", 30)
```

## 输出结果

```text
data[flat 30]: 0.3185689 -> 1.318569
reduced: [5] -> [5]
changed = 1
first [0]: 1.553096 -> 1.745031
```

## 换一个输入位置

```python
probe("test_reduce_log_sum_asc_axes", 0)
```

```text
data[flat 0]: 0.1589696 -> 1.15897
reduced: [5] -> [5]
changed = 1
first [0]: 1.553096 -> 1.745031
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_reduce_log_sum_asc_axes](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_log_sum_asc_axes)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ReduceLogSum：默认参数](/zh/blog/ai-onnx-reduce-log-sum-default/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

分别改动展平索引 30 和 0，两次变化都出现在 `reduced` 的 `[0]`。这个位置从原来的 `1.553096` 分别变成 `1.745031` 和 `1.745031`。一个输出位置可以对多处输入作出反应。

## 思考

在 `test_reduce_log_sum_asc_axes` 里同时改动这两个位置，`[0]` 的变化量能从两次单独实验相加得到吗？
