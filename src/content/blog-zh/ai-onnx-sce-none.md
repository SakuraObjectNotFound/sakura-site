---
title: "ONNX SoftmaxCrossEntropyLoss：无归约"
description: "在 ONNX 13 号算子集中观察交叉熵损失。固定 test_sce_none 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-10-30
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

模型显式指定的属性为 `{"reduction": "none"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_sce_none", 7)
```

## 输出结果

```text
x[flat 7]: 0.891773 -> 1.891773
z: [3] -> [3]
changed = 1
first [1]: 1.917614 -> 2.268136
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_sce_none](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sce_none)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX SoftmaxCrossEntropyLoss：无归约 权重](/zh/blog/ai-onnx-sce-none-weights/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感
我会先在输出 `z` 的 `[1]` 设检查点。该位置从 `1.917614` 变到 `2.268136`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`z` 有 2 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
