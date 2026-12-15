---
title: "ONNX Softmax：轴 0"
description: "谁说一人只能带一位朋友？输出端有 3 处变化。在 ONNX Softmax 的 test_softmax_axis_0 样例里，x 展平后下标 30 处的值从 0.1549474 改为 1.154947，其余输入不动。"
pubDate: 2026-09-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

改一个原始分数也可能移动同一切片中其他类别的概率。

把输入 `x` 展平后，将索引 30 处的值从 `0.1549474` 改为 `1.154947`。输出 `y` 有 3 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

模型显式指定的属性为 `{"axis": 0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_softmax_axis_0", 30)
```

## 输出结果

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 3
first [0, 2, 0]: 0.2420734 -> 0.170413
```

## 换一个输入位置

```python
probe("test_softmax_axis_0", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 3
first [0, 0, 0]: 0.2710024 -> 0.5026143
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_softmax_axis_0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_softmax_axis_0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Softmax：轴 2](/zh/blog/ai-onnx-softmax-axis-2/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

在 `Softmax` 中分别改动 `x` 的展平索引 30 和 0，`y` 各有 3 项变化，最先报告的坐标分别是 `[0, 2, 0]` 和 `[0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_softmax_axis_0` 里，若只记录 `first`，能判断这两组各 3 个位置有多少处重叠吗？还需要保存哪些索引？
