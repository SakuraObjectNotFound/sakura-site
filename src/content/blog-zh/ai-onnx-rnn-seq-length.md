---
title: "ONNX RNN：序列 长度"
description: "ONNX RNN（opset 22，test_rnn_seq_length）中，X 展平后下标 9 处的值从 10 改为 11。先别怀疑没按保存，差异确实全在容差以内。"
pubDate: 2026-06-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个时间步的改动可能传递到后续隐状态。

把输入 `X` 展平后，将索引 9 处的值从 `10` 改为 `11`。输出 `Y_h` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[2, 3, 3]` | `1, 2, 3, 4` |
| `W` | `float32` | `[1, 5, 3]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `R` | `float32` | `[1, 5, 5]` | `0.3336743, 1.494079, -0.2051583, 0.3130677` |
| `B` | `float32` | `[1, 10]` | `-1.048553, -1.420018, -1.70627, 1.950775` |

模型显式指定的属性为 `{"hidden_size": 5}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_rnn_seq_length", 9)
```

## 输出结果

```text
X[flat 9]: 10 -> 11
Y_h: [1, 3, 5] -> [1, 3, 5]
changed = 0
```

## 换一个输入位置

```python
probe("test_rnn_seq_length", 0)
```

```text
X[flat 0]: 1 -> 2
Y_h: [1, 3, 5] -> [1, 3, 5]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_rnn_seq_length](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_rnn_seq_length)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX RNN：基础输入 循环网络 默认值](/zh/blog/ai-onnx-simple-rnn-defaults/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

在 `RNN` 中，一次把 `10` 改成 `11`，另一次把 `1` 改成 `2`，`Y_h` 都没有出现超出容差的差异。样本只覆盖了索引 9 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

## 思考

读一遍 `test_rnn_seq_length` 的输入表。想让 `Y_h` 至少有一处可见变化，你会先改哪个值？为什么？
