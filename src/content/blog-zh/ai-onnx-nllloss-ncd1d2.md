---
title: "ONNX NegativeLogLikelihoodLoss：NCd1d2"
description: "输入换了个数，输出也恰好只换了一个。巧合吗？ONNX NegativeLogLikelihoodLoss（opset 22，test_nllloss_NCd1d2）中，input 展平后下标 270 处的值从 0.9774951 改为 1.977495。"
pubDate: 2026-08-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

标签选择分数项，权重与归约决定如何合并它们。

把输入 `input` 展平后，将索引 270 处的值从 `0.9774951` 改为 `1.977495`。输出 `loss` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float32` | `[3, 5, 6, 6]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `target` | `int64` | `[3, 6, 6]` | `1, 4, 0, 0` |

模型显式指定的属性为 `{"reduction": "none"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_nllloss_NCd1d2", 270)
```

## 输出结果

```text
input[flat 270]: 0.9774951 -> 1.977495
loss: [3, 6, 6] -> [3, 6, 6]
changed = 1
first [1, 3, 0]: -0.9774951 -> -1.977495
```

## 换一个输入位置

```python
probe("test_nllloss_NCd1d2", 0)
```

```text
input[flat 0]: 0.5488135 -> 1.548814
loss: [3, 6, 6] -> [3, 6, 6]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_nllloss_NCd1d2](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nllloss_NCd1d2)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX NegativeLogLikelihoodLoss：NCd1 均值 权重 负值 ii](/zh/blog/ai-onnx-nllloss-ncd1-mean-weight-negative-ii/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

每次都重新加载 `NegativeLogLikelihoodLoss` 的原始输入。改 `input` 的展平索引 270（`0.9774951` 到 `1.977495`），`loss` 有 1 项变化。改索引 0（`0.5488135` 到 `1.548814`），没有一项变化。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

对照 [`test_nllloss_NCd1d2_reduction_mean`](/zh/blog/ai-onnx-nllloss-ncd1d2-reduction-mean/) 时，我会先核对 `reduction`。本例中这一项为 `"none"`，对照例中为 `"mean"`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_nllloss_NCd1d2` 中，若把索引 270 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
