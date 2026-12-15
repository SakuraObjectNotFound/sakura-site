---
title: "ONNX LSTM：含 初始 偏置"
description: "找不同有点费眼睛，这一轮输出共变了 4 处。ONNX LSTM（opset 22，test_lstm_with_initial_bias）中，X 展平后下标 4 处的值从 5 改为 6。"
pubDate: 2026-10-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

单元状态和隐状态在时间轴上携带不同的信息。

把输入 `X` 展平后，将索引 4 处的值从 `5` 改为 `6`。输出 `Y_h` 有 4 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[1, 3, 3]` | `1, 2, 3, 4` |
| `W` | `float32` | `[1, 16, 3]` | `0.1, 0.1, 0.1, 0.1` |
| `R` | `float32` | `[1, 16, 4]` | `0.1, 0.1, 0.1, 0.1` |
| `B` | `float32` | `[1, 32]` | `0.1, 0.1, 0.1, 0.1` |

模型显式指定的属性为 `{"hidden_size": 4}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_lstm_with_initial_bias", 4)
```

## 输出结果

```text
X[flat 4]: 5 -> 6
Y_h: [1, 3, 4] -> [1, 3, 4]
changed = 4
first [0, 1, 0]: 0.5367278 -> 0.5571486
```

## 换一个输入位置

```python
probe("test_lstm_with_initial_bias", 0)
```

```text
X[flat 0]: 1 -> 2
Y_h: [1, 3, 4] -> [1, 3, 4]
changed = 4
first [0, 0, 0]: 0.2560645 -> 0.2957163
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_lstm_with_initial_bias](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_lstm_with_initial_bias)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX LSTM：按批次](/zh/blog/ai-onnx-lstm-batchwise/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

在 `LSTM` 中分别改动 `X` 的展平索引 4 和 0，`Y_h` 各有 4 项变化，最先报告的坐标分别是 `[0, 1, 0]` 和 `[0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_lstm_with_initial_bias` 里，若只记录 `first`，能判断这两组各 4 个位置有多少处重叠吗？还需要保存哪些索引？
