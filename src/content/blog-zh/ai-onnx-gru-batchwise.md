---
title: "ONNX GRU：按批次"
description: "在 ONNX 22 号算子集中观察门控循环状态。固定 test_gru_batchwise 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-03-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

更新门和重置门决定这次改动能在后续保留多少。

把输入 `X` 展平后，将索引 3 处的值从 `4` 改为 `5`。输出 `Y` 有 6 个位置的数值发生变化。输出 `Y_h` 有 6 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[3, 1, 2]` | `1, 2, 3, 4` |
| `W` | `float32` | `[1, 18, 2]` | `0.2, 0.2, 0.2, 0.2` |
| `R` | `float32` | `[1, 18, 6]` | `0.2, 0.2, 0.2, 0.2` |

模型显式指定的属性为 `{"hidden_size": 6, "layout": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gru_batchwise", 3)
```

## 输出结果

```text
X[flat 3]: 4 -> 5
Y: [3, 1, 1, 6] -> [3, 1, 1, 6]
changed = 6
first [1, 0, 0, 0]: 0.1751368 -> 0.1548234
Y_h: [3, 1, 6] -> [3, 1, 6]
changed = 6
first [1, 0, 0]: 0.1751368 -> 0.1548234
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gru_batchwise](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gru_batchwise)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX GRU：默认值](/zh/blog/ai-onnx-gru-defaults/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感
我会先在输出 `Y` 的 `[1, 0, 0, 0]` 设检查点。该位置从 `0.1751368` 变到 `0.1548234`，同一输出共有 6 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`Y` 有 12 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
