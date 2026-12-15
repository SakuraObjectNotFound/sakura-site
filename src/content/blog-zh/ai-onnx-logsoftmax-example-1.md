---
title: "ONNX LogSoftmax：1"
description: "输入端只改一笔，输出端的清单却有 3 行变化要记。在 ONNX LogSoftmax 的 test_logsoftmax_example_1 样例里，x 展平后下标 1 处的值从 0 改为 1，其余输入不动。"
pubDate: 2026-05-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个分数会影响同一轴切片使用的归一化项。

把输入 `x` 展平后，将索引 1 处的值从 `0` 改为 `1`。输出 `y` 有 3 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 3]` | `-1, 0, 1` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_logsoftmax_example_1", 1)
```

## 输出结果

```text
x[flat 1]: 0 -> 1
y: [1, 3] -> [1, 3]
changed = 3
first [0, 0]: -2.407606 -> -2.758624
```

## 换一个输入位置

```python
probe("test_logsoftmax_example_1", 0)
```

```text
x[flat 0]: -1 -> 0
y: [1, 3] -> [1, 3]
changed = 3
first [0, 0]: -2.407606 -> -1.551445
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_logsoftmax_example_1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_logsoftmax_example_1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX LogSoftmax：轴 2](/zh/blog/ai-onnx-logsoftmax-axis-2/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

在 `LogSoftmax` 中分别改动 `x` 的展平索引 1 和 0，`y` 各有 3 项变化，最先报告的坐标分别是 `[0, 0]` 和 `[0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_logsoftmax_example_1` 里，若只记录 `first`，能判断这两组各 3 个位置有多少处重叠吗？还需要保存哪些索引？
