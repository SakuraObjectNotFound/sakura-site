---
title: "ONNX SoftmaxCrossEntropyLoss：求和 对数概率"
description: "在 ONNX 13 号算子集中观察交叉熵损失。固定 test_sce_sum_log_prob 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-04-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

哪怕改动的类别并非目标类别，也能通过归一化影响损失。

把输入 `x` 展平后，将索引 7 处的值从 `0.891773` 改为 `1.891773`。输出 `z` 有 1 个位置的数值发生变化。输出 `log_prob` 有 5 个位置的数值发生变化。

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

probe("test_sce_sum_log_prob", 7)
```

## 输出结果

```text
x[flat 7]: 0.891773 -> 1.891773
z: [] -> []
changed = 1
first []: 4.684155 -> 5.034676
log_prob: [3, 5] -> [3, 5]
changed = 5
first [1, 0]: -1.655161 -> -2.005683
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_sce_sum_log_prob](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sce_sum_log_prob)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX SoftmaxCrossEntropyLoss：均值](/zh/blog/ai-onnx-sce-mean/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感
我会先在输出 `z` 的 `[]` 设检查点。该位置从 `4.684155` 变到 `5.034676`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
这次 `z` 的全部 1 个值都变了。换一个输入值后，这个结论还成立吗？试着找出一个反例。
