---
title: "ONNX GRU：序列 长度"
description: "谁跟着变了？逐项点名，输出里只有一个位置应声。在 ONNX GRU 的 test_gru_seq_length 样例里，X 展平后下标 9 处的值从 10 改为 11，其余输入不动。"
pubDate: 2026-05-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

更新门和重置门决定这次改动能在后续保留多少。

把输入 `X` 展平后，将索引 9 处的值从 `10` 改为 `11`。输出 `Y_h` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[2, 3, 3]` | `1, 2, 3, 4` |
| `W` | `float32` | `[1, 15, 3]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `R` | `float32` | `[1, 15, 5]` | `-0.4380743, -1.252795, 0.7774904, -1.613898` |
| `B` | `float32` | `[1, 30]` | `0.3764255, -1.099401, 0.2982382, 1.326386` |

模型显式指定的属性为 `{"hidden_size": 5}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gru_seq_length", 9)
```

## 输出结果

```text
X[flat 9]: 10 -> 11
Y_h: [1, 3, 5] -> [1, 3, 5]
changed = 1
first [0, 0, 2]: 0.3930167 -> 0.3926246
```

## 换一个输入位置

```python
probe("test_gru_seq_length", 0)
```

```text
X[flat 0]: 1 -> 2
Y_h: [1, 3, 5] -> [1, 3, 5]
changed = 5
first [0, 0, 0]: -0.001306729 -> -0.0002173711
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gru_seq_length](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gru_seq_length)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX GRU：按批次](/zh/blog/ai-onnx-gru-batchwise/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

每次都重新加载 `GRU` 的原始输入。改 `X` 的展平索引 9（`10` 到 `11`），`Y_h` 有 1 项变化。改索引 0（`1` 到 `2`），变化的有 5 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_gru_seq_length` 中，若把索引 9 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
