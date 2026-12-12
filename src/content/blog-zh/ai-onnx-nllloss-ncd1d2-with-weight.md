---
title: "ONNX NegativeLogLikelihoodLoss：NCd1d2 含 权重"
description: "在 ONNX 22 号算子集中观察负对数似然损失。固定 test_nllloss_NCd1d2_with_weight 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-04-26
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
| `weight` | `float32` | `[5]` | `0.5834042, 0.9364681, 0.9407817, 0.05250817` |

模型显式指定的属性为 `{"reduction": "none"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_nllloss_NCd1d2_with_weight", 270)
```

## 输出结果

```text
input[flat 270]: 0.9774951 -> 1.977495
loss: [3, 6, 6] -> [3, 6, 6]
changed = 1
first [1, 3, 0]: -0.9196095 -> -1.860391
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_nllloss_NCd1d2_with_weight](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nllloss_NCd1d2_with_weight)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX NegativeLogLikelihoodLoss：NCd1d2 归约 求和](/zh/blog/ai-onnx-nllloss-ncd1d2-reduction-sum/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感
我会先在输出 `loss` 的 `[1, 3, 0]` 设检查点。该位置从 `-0.9196095` 变到 `-1.860391`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`loss` 有 107 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
