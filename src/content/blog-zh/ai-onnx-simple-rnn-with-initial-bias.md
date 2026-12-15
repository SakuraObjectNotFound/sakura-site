---
title: "ONNX RNN：基础输入 循环网络 含 初始 偏置"
description: "在 ONNX RNN 的 test_simple_rnn_with_initial_bias 样例里，X 展平后下标 4 处的值从 5 改为 6，其余输入不动。输入端只改一笔，输出端的清单却有 5 行变化要记。"
pubDate: 2026-05-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个时间步的改动可能传递到后续隐状态。

把输入 `X` 展平后，将索引 4 处的值从 `5` 改为 `6`。输出 `Y_h` 有 5 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[1, 3, 3]` | `1, 2, 3, 4` |
| `W` | `float32` | `[1, 5, 3]` | `0.1, 0.1, 0.1, 0.1` |
| `R` | `float32` | `[1, 5, 5]` | `0.1, 0.1, 0.1, 0.1` |
| `B` | `float32` | `[1, 10]` | `0.1, 0.1, 0.1, 0.1` |

模型显式指定的属性为 `{"hidden_size": 5}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_simple_rnn_with_initial_bias", 4)
```

## 输出结果

```text
X[flat 4]: 5 -> 6
Y_h: [1, 3, 5] -> [1, 3, 5]
changed = 5
first [0, 1, 0]: 0.9216685 -> 0.9354091
```

## 换一个输入位置

```python
probe("test_simple_rnn_with_initial_bias", 0)
```

```text
X[flat 0]: 1 -> 2
Y_h: [1, 3, 5] -> [1, 3, 5]
changed = 5
first [0, 0, 0]: 0.6043678 -> 0.6640368
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_simple_rnn_with_initial_bias](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_simple_rnn_with_initial_bias)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

在 `RNN` 中分别改动 `X` 的展平索引 4 和 0，`Y_h` 各有 5 项变化，最先报告的坐标分别是 `[0, 1, 0]` 和 `[0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_simple_rnn_with_initial_bias` 里，若只记录 `first`，能判断这两组各 5 个位置有多少处重叠吗？还需要保存哪些索引？
