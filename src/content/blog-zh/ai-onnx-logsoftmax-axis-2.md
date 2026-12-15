---
title: "ONNX LogSoftmax：轴 2"
description: "在 ONNX LogSoftmax 的 test_logsoftmax_axis_2 样例里，x 展平后下标 30 处的值从 0.1549474 改为 1.154947，其余输入不动。谁说一人只能带一位朋友？输出端有 5 处变化。"
pubDate: 2026-05-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个分数会影响同一轴切片使用的归一化项。

把输入 `x` 展平后，将索引 30 处的值从 `0.1549474` 改为 `1.154947`。输出 `y` 有 5 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

模型显式指定的属性为 `{"axis": 2}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_logsoftmax_axis_2", 30)
```

## 输出结果

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 5
first [1, 2, 0]: -2.464021 -> -1.600484
```

## 换一个输入位置

```python
probe("test_logsoftmax_axis_2", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 5
first [0, 0, 0]: -1.488776 -> -0.8164438
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_logsoftmax_axis_2](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_logsoftmax_axis_2)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX LogSoftmax：默认参数 轴](/zh/blog/ai-onnx-logsoftmax-default-axis/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

在 `LogSoftmax` 中分别改动 `x` 的展平索引 30 和 0，`y` 各有 5 项变化，最先报告的坐标分别是 `[1, 2, 0]` 和 `[0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

对照 [`test_logsoftmax_default_axis`](/zh/blog/ai-onnx-logsoftmax-default-axis/) 时，我会先核对 `axis`。本例中这一项为 `2`，对照例省略了这一项。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_logsoftmax_axis_2` 里，若只记录 `first`，能判断这两组各 5 个位置有多少处重叠吗？还需要保存哪些索引？
