---
title: "ONNX RNN：基础输入 循环网络 按批次"
description: "输入只动一格，输出却有 8 处跟着起身。ONNX RNN（opset 22，test_simple_rnn_batchwise）中，X 展平后下标 3 处的值从 4 改为 5。"
pubDate: 2026-10-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个时间步的改动可能传递到后续隐状态。

把输入 `X` 展平后，将索引 3 处的值从 `4` 改为 `5`。输出 `Y` 有 4 个位置的数值发生变化。输出 `Y_h` 有 4 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[3, 1, 2]` | `1, 2, 3, 4` |
| `W` | `float32` | `[1, 4, 2]` | `0.5, 0.5, 0.5, 0.5` |
| `R` | `float32` | `[1, 4, 4]` | `0.5, 0.5, 0.5, 0.5` |

模型显式指定的属性为 `{"hidden_size": 4, "layout": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_simple_rnn_batchwise", 3)
```

## 输出结果

```text
X[flat 3]: 4 -> 5
Y: [3, 1, 1, 4] -> [3, 1, 1, 4]
changed = 4
first [1, 0, 0, 0]: 0.9981779 -> 0.9993293
Y_h: [3, 1, 4] -> [3, 1, 4]
changed = 4
first [1, 0, 0]: 0.9981779 -> 0.9993293
```

## 换一个输入位置

```python
probe("test_simple_rnn_batchwise", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [3, 1, 1, 4] -> [3, 1, 1, 4]
changed = 4
first [0, 0, 0, 0]: 0.9051482 -> 0.9640276
Y_h: [3, 1, 4] -> [3, 1, 4]
changed = 4
first [0, 0, 0]: 0.9051482 -> 0.9640276
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_simple_rnn_batchwise](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_simple_rnn_batchwise)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX RNN：序列 长度](/zh/blog/ai-onnx-rnn-seq-length/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

在 `RNN` 中分别改动 `X` 的展平索引 3 和 0，`Y` 各有 4 项变化，最先报告的坐标分别是 `[1, 0, 0, 0]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_simple_rnn_batchwise` 里，若只记录 `first`，能判断这两组各 4 个位置有多少处重叠吗？还需要保存哪些索引？
