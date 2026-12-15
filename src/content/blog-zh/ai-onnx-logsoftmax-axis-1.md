---
title: "ONNX LogSoftmax：轴 1"
description: "谁说一人只能带一位朋友？输出端有 4 处变化。ONNX LogSoftmax（opset 13，test_logsoftmax_axis_1）中，x 展平后下标 30 处的值从 0.1549474 改为 1.154947。"
pubDate: 2026-12-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个分数会影响同一轴切片使用的归一化项。

把输入 `x` 展平后，将索引 30 处的值从 `0.1549474` 改为 `1.154947`。输出 `y` 有 4 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

模型显式指定的属性为 `{"axis": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_logsoftmax_axis_1", 30)
```

## 输出结果

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 4
first [1, 0, 0]: -0.4155794 -> -0.5136812
```

## 换一个输入位置

```python
probe("test_logsoftmax_axis_1", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 4
first [0, 0, 0]: -0.6378599 -> -0.2839039
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_logsoftmax_axis_1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_logsoftmax_axis_1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX LogSoftmax：大数输入](/zh/blog/ai-onnx-logsoftmax-large-number/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

在 `LogSoftmax` 中分别改动 `x` 的展平索引 30 和 0，`y` 各有 4 项变化，最先报告的坐标分别是 `[1, 0, 0]` 和 `[0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_logsoftmax_axis_1` 里，若只记录 `first`，能判断这两组各 4 个位置有多少处重叠吗？还需要保存哪些索引？
