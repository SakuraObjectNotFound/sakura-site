---
title: "ONNX QuantizeLinear：e5m2"
description: "在 ONNX 23 号算子集中观察线性量化。固定 test_quantizelinear_e5m2 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-11-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

尺度和零点将一段连续范围映射到离散编码。

把输入 `x` 展平后，将索引 2 处的值从 `2` 改为 `3`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[5]` | `0, 1, 2, 100000` |
| `y_scale` | `float32` | `[]` | `2` |
| `y_zero_point` | `(numpy.uint8, [('e5m2', 'u1')])` | `[1]` | `0` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_quantizelinear_e5m2", 2)
```

## 输出结果

```text
x[flat 2]: 2 -> 3
y: [5] -> [5]
changed = 1
first [2]: 60 -> 62
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_quantizelinear_e5m2](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_quantizelinear_e5m2)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX QuantizeLinear：分块 对称](/zh/blog/ai-onnx-quantizelinear-blocked-symmetric/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感
我会先在输出 `y` 的 `[2]` 设检查点。该位置从 `60` 变到 `62`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`y` 有 4 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
