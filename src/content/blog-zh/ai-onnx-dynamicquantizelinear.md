---
title: "ONNX DynamicQuantizeLinear：动态量化的单点扰动"
description: "在 ONNX 11 号算子集中观察动态量化。固定 test_dynamicquantizelinear 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-06-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

改动取值范围的端点还可能改变输出的尺度和零点。

把输入 `x` 展平后，将索引 3 处的值从 `-2.5` 改为 `-1.5`。输出 `y` 有 1 个位置的数值发生变化。输出 `y_scale` 的数值都在允许的误差范围内。输出 `y_zero_point` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[6]` | `0, 2, -3, -2.5` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_dynamicquantizelinear", 3)
```

## 输出结果

```text
x[flat 3]: -2.5 -> -1.5
y: [6] -> [6]
changed = 1
first [3]: 26 -> 77
y_scale: [] -> []
changed = 0
y_zero_point: [] -> []
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_dynamicquantizelinear](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_dynamicquantizelinear)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX DynamicQuantizeLinear：最小值 调整后](/zh/blog/ai-onnx-dynamicquantizelinear-min-adjusted/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感
我会先在输出 `y` 的 `[3]` 设检查点。该位置从 `26` 变到 `77`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`y` 有 5 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
