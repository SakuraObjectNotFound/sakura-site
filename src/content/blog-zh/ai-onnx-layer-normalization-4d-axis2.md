---
title: "ONNX LayerNormalization：沿轴 2 处理 4 维张量"
description: "谁说一人只能带一位朋友？输出端有 22 处变化。ONNX LayerNormalization（opset 17，test_layer_normalization_4d_axis2）中，X 展平后下标 60 处的值从 -0.6724604 改为 0.3275396。"
pubDate: 2026-07-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

轴决定哪些维度共同计算统计量。

把输入 `X` 展平后，将索引 60 处的值从 `-0.6724604` 改为 `0.3275396`。输出 `Y` 有 20 个位置的数值发生变化。输出 `Mean` 有 1 个位置的数值发生变化。输出 `InvStdDev` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[2, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `W` | `float32` | `[4, 5]` | `0.2395828, -0.3698012, 0.9725358, 2.133868` |
| `B` | `float32` | `[4, 5]` | `1.154184, 0.1725044, 0.02106202, 0.09945446` |

模型显式指定的属性为 `{"axis": 2}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_layer_normalization_4d_axis2", 60)
```

## 输出结果

```text
X[flat 60]: -0.6724604 -> 0.3275396
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 20
first [1, 0, 0, 0]: 1.049898 -> 1.35635
Mean: [2, 3, 1, 1] -> [2, 3, 1, 1]
changed = 1
first [1, 0, 0, 0]: -0.3521711 -> -0.3021711
InvStdDev: [2, 3, 1, 1] -> [2, 3, 1, 1]
changed = 1
first [1, 0, 0, 0]: 1.359028 -> 1.340018
```

## 换一个输入位置

```python
probe("test_layer_normalization_4d_axis2", 0)
```

```text
X[flat 0]: 1.764052 -> 2.764052
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 20
first [0, 0, 0, 0]: 1.490855 -> 1.698914
Mean: [2, 3, 1, 1] -> [2, 3, 1, 1]
changed = 1
first [0, 0, 0, 0]: 0.5693346 -> 0.6193346
InvStdDev: [2, 3, 1, 1] -> [2, 3, 1, 1]
changed = 1
first [0, 0, 0, 0]: 1.176209 -> 1.060121
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_layer_normalization_4d_axis2](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_layer_normalization_4d_axis2)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX LayerNormalization：4 维 轴 0](/zh/blog/ai-onnx-layer-normalization-4d-axis0/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

在 `LayerNormalization` 中分别改动 `X` 的展平索引 60 和 0，`Y` 各有 20 项变化，最先报告的坐标分别是 `[1, 0, 0, 0]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_layer_normalization_4d_axis2` 里，若只记录 `first`，能判断这两组各 20 个位置有多少处重叠吗？还需要保存哪些索引？
