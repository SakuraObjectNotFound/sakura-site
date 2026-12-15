---
title: "ONNX LSTM：按批次"
description: "输入端只改一笔，输出端的清单却有 14 行变化要记。ONNX LSTM（opset 22，test_lstm_batchwise）中，X 展平后下标 3 处的值从 4 改为 5。"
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

## 换一个输入位置

```python
probe("test_lstm_batchwise", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [3, 1, 1, 7] -> [3, 1, 1, 7]
changed = 7
first [0, 0, 0, 0]: 0.3336926 -> 0.4344973
Y_h: [3, 1, 7] -> [3, 1, 7]
changed = 7
first [0, 0, 0]: 0.3336926 -> 0.4344973
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_lstm_batchwise](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_lstm_batchwise)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX LSTM：默认值](/zh/blog/ai-onnx-lstm-defaults/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

在 `LSTM` 中分别改动 `X` 的展平索引 3 和 0，`Y` 各有 7 项变化，最先报告的坐标分别是 `[1, 0, 0, 0]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_lstm_batchwise` 里，若只记录 `first`，能判断这两组各 7 个位置有多少处重叠吗？还需要保存哪些索引？
