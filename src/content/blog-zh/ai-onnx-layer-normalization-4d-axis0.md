---
title: "ONNX LayerNormalization：沿轴 0 处理 4 维张量"
description: "这次有连锁反应，122 个输出位置的差异越过了容差。ONNX LayerNormalization（opset 17，test_layer_normalization_4d_axis0）中，X 展平后下标 60 处的值从 -0.6724604 改为 0.3275396。"
pubDate: 2026-07-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

轴决定哪些维度共同计算统计量。

把输入 `X` 展平后，将索引 60 处的值从 `-0.6724604` 改为 `0.3275396`。输出 `Y` 有 120 个位置的数值发生变化。输出 `Mean` 有 1 个位置的数值发生变化。输出 `InvStdDev` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[2, 3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `W` | `float32` | `[2, 3, 4, 5]` | `0.3764255, -1.099401, 0.2982382, 1.326386` |
| `B` | `float32` | `[2, 3, 4, 5]` | `-0.637437, -0.3972718, -0.1328806, -0.2977909` |

模型显式指定的属性为 `{"axis": 0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_layer_normalization_4d_axis0", 60)
```

## 输出结果

```text
X[flat 60]: -0.6724604 -> 0.3275396
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 120
first [0, 0, 0, 0]: -0.04985934 -> -0.05147672
Mean: [1, 1, 1, 1] -> [1, 1, 1, 1]
changed = 1
first [0, 0, 0, 0]: 0.1326118 -> 0.1409451
InvStdDev: [1, 1, 1, 1] -> [1, 1, 1, 1]
changed = 1
first [0, 0, 0, 0]: 0.9567863 -> 0.9590514
```

## 换一个输入位置

```python
probe("test_layer_normalization_4d_axis0", 0)
```

```text
X[flat 0]: 1.764052 -> 2.764052
Y: [2, 3, 4, 5] -> [2, 3, 4, 5]
changed = 120
first [0, 0, 0, 0]: -0.04985934 -> 0.2923301
Mean: [1, 1, 1, 1] -> [1, 1, 1, 1]
changed = 1
first [0, 0, 0, 0]: 0.1326118 -> 0.1409451
InvStdDev: [1, 1, 1, 1] -> [1, 1, 1, 1]
changed = 1
first [0, 0, 0, 0]: 0.9567863 -> 0.9416274
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_layer_normalization_4d_axis0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_layer_normalization_4d_axis0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX LayerNormalization：4 维 轴 1](/zh/blog/ai-onnx-layer-normalization-4d-axis1/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

在 `LayerNormalization` 中分别改动 `X` 的展平索引 60 和 0，`Y` 各有 120 项变化，最先报告的坐标分别是 `[0, 0, 0, 0]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_layer_normalization_4d_axis0` 里，若只记录 `first`，能判断这两组各 120 个位置有多少处重叠吗？还需要保存哪些索引？
