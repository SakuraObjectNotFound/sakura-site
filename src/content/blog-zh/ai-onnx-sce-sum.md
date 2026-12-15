---
title: "ONNX SoftmaxCrossEntropyLoss：求和"
description: "输出端的独角戏，变动只落在一个位置。ONNX SoftmaxCrossEntropyLoss（opset 13，test_sce_sum）中，x 展平后下标 7 处的值从 0.891773 改为 1.891773。"
pubDate: 2026-07-06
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

模型显式指定的属性为 `{"reduction": "sum"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_sce_sum", 7)
```

## 输出结果

```text
x[flat 7]: 0.891773 -> 1.891773
z: [] -> []
changed = 1
first []: 4.684155 -> 5.034676
```

## 换一个输入位置

```python
probe("test_sce_sum", 0)
```

```text
x[flat 0]: 0.5488135 -> 1.548814
z: [] -> []
changed = 1
first []: 4.684155 -> 4.973788
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_sce_sum](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sce_sum)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX SoftmaxCrossEntropyLoss：求和 对数概率](/zh/blog/ai-onnx-sce-sum-log-prob/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

分别改动展平索引 7 和 0，两次变化都出现在 `z` 的 `[]`。这个位置从原来的 `4.684155` 分别变成 `5.034676` 和 `4.973788`。一个输出位置可以对多处输入作出反应。

## 思考

在 `test_sce_sum` 里同时改动这两个位置，`[]` 的变化量能从两次单独实验相加得到吗？
