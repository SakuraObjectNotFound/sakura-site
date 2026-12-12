---
title: "ONNX LayerNormalization：2 维 轴 0"
description: "在 ONNX 17 号算子集中观察层归一化。固定 test_layer_normalization_2d_axis0 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-10-22
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

轴决定哪些维度共同计算统计量。

把输入 `X` 展平后，将索引 6 处的值从 `0.9500884` 改为 `1.950089`。输出 `Y` 有 12 个位置的数值发生变化。输出 `Mean` 有 1 个位置的数值发生变化。输出 `InvStdDev` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[3, 4]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `W` | `float32` | `[3, 4]` | `0.7610377, 0.121675, 0.4438632, 0.3336743` |
| `B` | `float32` | `[3, 4]` | `2.269755, -1.454366, 0.04575852, -0.1871839` |

模型显式指定的属性为 `{"axis": 0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_layer_normalization_2d_axis0", 6)
```

## 输出结果

```text
X[flat 6]: 0.9500884 -> 1.950089
Y: [3, 4] -> [3, 4]
changed = 12
first [0, 0]: 3.107588 -> 2.99351
Mean: [1, 1] -> [1, 1]
changed = 1
first [0, 0]: 0.7482124 -> 0.8315458
InvStdDev: [1, 1] -> [1, 1]
changed = 1
first [0, 0]: 1.083743 -> 1.019845
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_layer_normalization_2d_axis0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_layer_normalization_2d_axis0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX LayerNormalization：4 维 轴 3](/zh/blog/ai-onnx-layer-normalization-4d-axis3/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感
我会先在输出 `Y` 的 `[0, 0]` 设检查点。该位置从 `3.107588` 变到 `2.99351`，同一输出共有 12 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
这次 `Y` 的全部 12 个值都变了。换一个输入值后，这个结论还成立吗？试着找出一个反例。
