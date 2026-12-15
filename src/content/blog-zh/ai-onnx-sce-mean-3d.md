---
title: "ONNX SoftmaxCrossEntropyLoss：均值 3 维"
description: "对照表上只需要一支笔、一个圈，输出就这一处变了。在 ONNX SoftmaxCrossEntropyLoss 的 test_sce_mean_3d 样例里，x 展平后下标 15 处的值从 0.0871293 改为 1.087129，其余输入不动。"
pubDate: 2026-12-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

哪怕改动的类别并非目标类别，也能通过归一化影响损失。

把输入 `x` 展平后，将索引 15 处的值从 `0.0871293` 改为 `1.087129`。输出 `z` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 5, 2]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `y` | `int64` | `[3, 2]` | `3, 3, 2, 4` |

模型显式指定的属性为 `{"reduction": "mean"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_sce_mean_3d", 15)
```

## 输出结果

```text
x[flat 15]: 0.0871293 -> 1.087129
z: [] -> []
changed = 1
first []: 1.692594 -> 1.721238
```

## 换一个输入位置

```python
probe("test_sce_mean_3d", 0)
```

```text
x[flat 0]: 0.5488135 -> 1.548814
z: [] -> []
changed = 1
first []: 1.692594 -> 1.739039
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_sce_mean_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sce_mean_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX SoftmaxCrossEntropyLoss：无归约](/zh/blog/ai-onnx-sce-none/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

分别改动展平索引 15 和 0，两次变化都出现在 `z` 的 `[]`。这个位置从原来的 `1.692594` 分别变成 `1.721238` 和 `1.739039`。一个输出位置可以对多处输入作出反应。

## 思考

在 `test_sce_mean_3d` 里同时改动这两个位置，`[]` 的变化量能从两次单独实验相加得到吗？
