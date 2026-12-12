---
title: "ONNX LSTM：按批次"
description: "在 ONNX 22 号算子集中观察长短期记忆状态。固定 test_lstm_batchwise 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-07-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

单元状态和隐状态在时间轴上携带不同的信息。

把输入 `X` 展平后，将索引 3 处的值从 `4` 改为 `5`。输出 `Y` 有 7 个位置的数值发生变化。输出 `Y_h` 有 7 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[3, 1, 2]` | `1, 2, 3, 4` |
| `W` | `float32` | `[1, 28, 2]` | `0.3, 0.3, 0.3, 0.3` |
| `R` | `float32` | `[1, 28, 7]` | `0.3, 0.3, 0.3, 0.3` |

模型显式指定的属性为 `{"hidden_size": 7, "layout": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_lstm_batchwise", 3)
```

## 输出结果

```text
X[flat 3]: 4 -> 5
Y: [3, 1, 1, 7] -> [3, 1, 1, 7]
changed = 7
first [1, 0, 0, 0]: 0.6223932 -> 0.6575506
Y_h: [3, 1, 7] -> [3, 1, 7]
changed = 7
first [1, 0, 0]: 0.6223932 -> 0.6575506
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_lstm_batchwise](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_lstm_batchwise)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX LSTM：默认值](/zh/blog/ai-onnx-lstm-defaults/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感
我会先在输出 `Y` 的 `[1, 0, 0, 0]` 设检查点。该位置从 `0.6223932` 变到 `0.6575506`，同一输出共有 7 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`Y` 有 14 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
