---
title: "ONNX MeanVarianceNormalization：mvn"
description: "在 ONNX 13 号算子集中观察均值方差归一化。固定 test_mvn 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_mvn](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_mvn)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感
我会先在输出 `Y` 的 `[0, 1, 0, 0]` 设检查点。该位置从 `-1.210676` 变到 `-1.482835`，同一输出共有 9 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`Y` 有 18 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
