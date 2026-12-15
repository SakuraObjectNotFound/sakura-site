---
title: "ONNX SoftmaxCrossEntropyLoss：均值 权重"
description: "输入换了个数，输出也恰好只换了一个。巧合吗？在 ONNX SoftmaxCrossEntropyLoss 的 test_sce_mean_weight 样例里，x 展平后下标 7 处的值从 0.891773 改为 1.891773，其余输入不动。"
pubDate: 2026-03-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

哪怕改动的类别并非目标类别，也能通过归一化影响损失。

把输入 `x` 展平后，将索引 7 处的值从 `0.891773` 改为 `1.891773`。输出 `z` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `y` | `int64` | `[3]` | `1, 4, 3` |
| `w` | `float32` | `[5]` | `0.9, 0.7, 0.8, 0.9` |

模型显式指定的属性为 `{"reduction": "mean"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_sce_mean_weight", 7)
```

## 输出结果

```text
x[flat 7]: 0.891773 -> 1.891773
z: [] -> []
changed = 1
first []: 1.569033 -> 1.695221
```

## 换一个输入位置

```python
probe("test_sce_mean_weight", 0)
```

```text
x[flat 0]: 0.5488135 -> 1.548814
z: [] -> []
changed = 1
first []: 1.569033 -> 1.650131
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_sce_mean_weight](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sce_mean_weight)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

分别改动展平索引 7 和 0，两次变化都出现在 `z` 的 `[]`。这个位置从原来的 `1.569033` 分别变成 `1.695221` 和 `1.650131`。一个输出位置可以对多处输入作出反应。

## 思考

在 `test_sce_mean_weight` 里同时改动这两个位置，`[]` 的变化量能从两次单独实验相加得到吗？
