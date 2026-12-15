---
title: "ONNX DynamicQuantizeLinear：动态量化的单点扰动"
description: "输出端只留下一枚超过容差的脚印。ONNX DynamicQuantizeLinear（opset 11，test_dynamicquantizelinear）中，x 展平后下标 3 处的值从 -2.5 改为 -1.5。"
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

## 换一个输入位置

```python
probe("test_dynamicquantizelinear", 0)
```

```text
x[flat 0]: 0 -> 1
y: [6] -> [6]
changed = 1
first [0]: 153 -> 204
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

在 `DynamicQuantizeLinear` 的两次实验里，`changed` 都是 1。改输入索引 3，输出 `[3]` 从 `26` 变为 `77`。改索引 0，变化移到了 `[0]`，从 `153` 变为 `204`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_dynamicquantizelinear` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[3]` 和 `[0]`？
