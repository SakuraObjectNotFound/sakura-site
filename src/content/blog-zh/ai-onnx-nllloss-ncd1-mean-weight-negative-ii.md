---
title: "ONNX NegativeLogLikelihoodLoss：NCd1 均值 权重 负值 ii"
description: "在 ONNX 22 号算子集中观察负对数似然损失。固定 test_nllloss_NCd1_mean_weight_negative_ii 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-06-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

标签选择分数项，权重与归约决定如何合并它们。

把输入 `input` 展平后，将索引 45 处的值从 `0.6706378` 改为 `1.670638`。输出 `loss` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float32` | `[3, 5, 6]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `target` | `int64` | `[3, 6]` | `-1, 0, 3, 2` |
| `weight` | `float32` | `[5]` | `0.2884764, 0.4332881, 0.7561067, 0.3960983` |

模型显式指定的属性为 `{"ignore_index": -1, "reduction": "mean"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_nllloss_NCd1_mean_weight_negative_ii", 45)
```

## 输出结果

```text
input[flat 45]: 0.6706378 -> 1.670638
loss: [] -> []
changed = 1
first []: -0.4426596 -> -0.5381241
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_nllloss_NCd1_mean_weight_negative_ii](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_nllloss_NCd1_mean_weight_negative_ii)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX NegativeLogLikelihoodLoss：NCd1d2 含 权重](/zh/blog/ai-onnx-nllloss-ncd1d2-with-weight/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感
我会先在输出 `loss` 的 `[]` 设检查点。该位置从 `-0.4426596` 变到 `-0.5381241`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
这次 `loss` 的全部 1 个值都变了。换一个输入值后，这个结论还成立吗？试着找出一个反例。
