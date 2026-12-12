---
title: "ONNX QuantizeLinear：轴"
description: "在 ONNX 23 号算子集中观察线性量化。固定 test_quantizelinear_axis 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-12-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

尺度和零点将一段连续范围映射到离散编码。

把输入 `x` 展平后，将索引 9 处的值从 `252` 改为 `253`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 3, 2]` | `-162, 10, -100, 232` |
| `y_scale` | `float32` | `[3]` | `2, 4, 5` |
| `y_zero_point` | `uint8` | `[3]` | `84, 24, 196` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_quantizelinear_axis", 9)
```

## 输出结果

```text
x[flat 9]: 252 -> 253
y: [1, 3, 3, 2] -> [1, 3, 3, 2]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_quantizelinear_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_quantizelinear_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX QuantizeLinear：e5m2](/zh/blog/ai-onnx-quantizelinear-e5m2/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感
输入 `x` 的改动在输出 `y` 上没有产生超过容差的差异。我会再换一个位置或跨过一个取值边界，检验这个现象能否重现。

## 思考
这次 `y` 的 18 个值都没有超出容差。怎样用一个新的输入，区分舍入误差和算子本身屏蔽了这次变化？
