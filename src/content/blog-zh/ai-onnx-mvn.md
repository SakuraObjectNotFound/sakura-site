---
title: "ONNX MeanVarianceNormalization：mvn"
description: "输入只动一格，输出却有 9 处跟着起身。ONNX MeanVarianceNormalization（opset 13，test_mvn）中，X 展平后下标 13 处的值从 0.01665257 改为 1.016653。"
pubDate: 2026-08-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

所选轴决定哪些元素参与均值与方差计算。

把输入 `X` 展平后，将索引 13 处的值从 `0.01665257` 改为 `1.016653`。输出 `Y` 有 9 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[3, 3, 3, 1]` | `0.8439683, 0.5665144, 0.05836735, 0.02916367` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_mvn", 13)
```

## 输出结果

```text
X[flat 13]: 0.01665257 -> 1.016653
Y: [3, 3, 3, 1] -> [3, 3, 3, 1]
changed = 9
first [0, 1, 0, 0]: -1.210676 -> -1.482835
```

## 换一个输入位置

```python
probe("test_mvn", 0)
```

```text
X[flat 0]: 0.8439683 -> 1.843968
Y: [3, 3, 3, 1] -> [3, 3, 3, 1]
changed = 9
first [0, 0, 0, 0]: 1.354642 -> 2.493299
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_mvn](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_mvn)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

在 `MeanVarianceNormalization` 中分别改动 `X` 的展平索引 13 和 0，`Y` 各有 9 项变化，最先报告的坐标分别是 `[0, 1, 0, 0]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_mvn` 里，若只记录 `first`，能判断这两组各 9 个位置有多少处重叠吗？还需要保存哪些索引？
