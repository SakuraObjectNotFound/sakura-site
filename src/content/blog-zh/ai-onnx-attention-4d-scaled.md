---
title: "ONNX Attention：4 维 缩放"
description: "在 ONNX 23 号算子集中观察注意力权重与输出。固定 test_attention_4d_scaled 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-06-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

单个分量也可能通过注意力权重影响多个位置。

把输入 `Q` 展平后，将索引 96 处的值从 `0.5865129` 改为 `1.586513`。输出 `Y` 有 8 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `Q` | `float32` | `[2, 3, 4, 8]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `K` | `float32` | `[2, 3, 6, 8]` | `0.186193, 0.9443724, 0.7395508, 0.4904588` |
| `V` | `float32` | `[2, 3, 6, 8]` | `0.07086978, 0.292794, 0.1523547, 0.4174864` |

模型显式指定的属性为 `{"scale": 0.009999999776482582}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_attention_4d_scaled", 96)
```

## 输出结果

```text
Q[flat 96]: 0.5865129 -> 1.586513
Y: [2, 3, 4, 8] -> [2, 3, 4, 8]
changed = 8
first [1, 0, 0, 0]: 0.6648621 -> 0.6642372
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_attention_4d_scaled](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_attention_4d_scaled)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Attention：3 维](/zh/blog/ai-onnx-attention-3d/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感
我会先在输出 `Y` 的 `[1, 0, 0, 0]` 设检查点。该位置从 `0.6648621` 变到 `0.6642372`，同一输出共有 8 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`Y` 有 184 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
