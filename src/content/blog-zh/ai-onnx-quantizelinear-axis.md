---
title: "ONNX QuantizeLinear：轴"
description: "在 ONNX QuantizeLinear 的 test_quantizelinear_axis 样例里，x 展平后下标 9 处的值从 252 改为 253，其余输入不动。输出集体保密，容差之外找不到一条线索。"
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

## 换一个输入位置

```python
probe("test_quantizelinear_axis", 0)
```

```text
x[flat 0]: -162 -> -161
y: [1, 3, 3, 2] -> [1, 3, 3, 2]
changed = 1
first [0, 0, 0, 0]: 3 -> 4
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_quantizelinear_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_quantizelinear_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX QuantizeLinear：e5m2](/zh/blog/ai-onnx-quantizelinear-e5m2/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

每次都重新加载 `QuantizeLinear` 的原始输入。改 `x` 的展平索引 9（`252` 到 `253`），`y` 没有一项变化。改索引 0（`-162` 到 `-161`），变化的有 1 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_quantizelinear_axis` 中，若把索引 9 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
