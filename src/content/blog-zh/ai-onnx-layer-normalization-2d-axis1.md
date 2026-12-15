---
title: "ONNX LayerNormalization：沿轴 1 处理 2 维张量"
description: "一处小改动，在输出端收到了 6 份回信。在 ONNX LayerNormalization 的 test_layer_normalization_2d_axis1 样例里，X 展平后下标 6 处的值从 0.9500884 改为 1.950089，其余输入不动。"
pubDate: 2026-05-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

轴决定哪些维度共同计算统计量。

把输入 `X` 展平后，将索引 6 处的值从 `0.9500884` 改为 `1.950089`。输出 `Y` 有 4 个位置的数值发生变化。输出 `Mean` 有 1 个位置的数值发生变化。输出 `InvStdDev` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[3, 4]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `W` | `float32` | `[4]` | `-0.6724604, -0.3595532, -0.8131463, -1.726283` |
| `B` | `float32` | `[4]` | `0.1774261, -0.4017809, -1.630198, 0.4627823` |

模型显式指定的属性为 `{"axis": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_layer_normalization_2d_axis1", 6)
```

## 输出结果

```text
X[flat 6]: 0.9500884 -> 1.950089
Y: [3, 4] -> [3, 4]
changed = 4
first [1, 0]: -0.7234887 -> -0.4550258
Mean: [3, 1] -> [3, 1]
changed = 1
first [1, 0]: 0.4222528 -> 0.6722529
InvStdDev: [3, 1] -> [3, 1]
changed = 1
first [1, 0]: 0.9269525 -> 0.786832
```

## 换一个输入位置

```python
probe("test_layer_normalization_2d_axis1", 0)
```

```text
X[flat 0]: 1.764052 -> 2.764052
Y: [3, 4] -> [3, 4]
changed = 4
first [0, 0]: -0.2196706 -> -0.6515585
Mean: [3, 1] -> [3, 1]
changed = 1
first [0, 0]: 1.34596 -> 1.59596
InvStdDev: [3, 1] -> [3, 1]
changed = 1
first [0, 0]: 1.412399 -> 1.055365
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_layer_normalization_2d_axis1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_layer_normalization_2d_axis1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

在 `LayerNormalization` 中分别改动 `X` 的展平索引 6 和 0，`Y` 各有 4 项变化，最先报告的坐标分别是 `[1, 0]` 和 `[0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_layer_normalization_2d_axis1` 里，若只记录 `first`，能判断这两组各 4 个位置有多少处重叠吗？还需要保存哪些索引？
