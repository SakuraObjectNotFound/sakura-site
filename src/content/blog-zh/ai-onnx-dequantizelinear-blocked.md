---
title: "ONNX DequantizeLinear：分块"
description: "只有一个位置的变化超过了容差。猜猜在哪儿？在 ONNX DequantizeLinear 的 test_dequantizelinear_blocked 样例里，x 展平后下标 12 处的值从 5 改为 6，其余输入不动。"
pubDate: 2026-08-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

固定尺度时，相邻编码在输出中通常相差一个尺度步长。

把输入 `x` 展平后，将索引 12 处的值从 `5` 改为 `6`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `uint8` | `[1, 4, 3, 2]` | `3, 89, 34, 200` |
| `x_scale` | `float32` | `[1, 2, 3, 2]` | `3, 2, 4, 1` |
| `x_zero_point` | `uint8` | `[1, 2, 3, 2]` | `1, 0, 0, 1` |

模型显式指定的属性为 `{"axis": 1, "block_size": 2}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_dequantizelinear_blocked", 12)
```

## 输出结果

```text
x[flat 12]: 5 -> 6
y: [1, 4, 3, 2] -> [1, 4, 3, 2]
changed = 1
first [0, 2, 0, 0]: 10 -> 15
```

## 换一个输入位置

```python
probe("test_dequantizelinear_blocked", 0)
```

```text
x[flat 0]: 3 -> 4
y: [1, 4, 3, 2] -> [1, 4, 3, 2]
changed = 1
first [0, 0, 0, 0]: 6 -> 9
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_dequantizelinear_blocked](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_dequantizelinear_blocked)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX DequantizeLinear：e5m2](/zh/blog/ai-onnx-dequantizelinear-e5m2/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

在 `DequantizeLinear` 的两次实验里，`changed` 都是 1。改输入索引 12，输出 `[0, 2, 0, 0]` 从 `10` 变为 `15`。改索引 0，变化移到了 `[0, 0, 0, 0]`，从 `6` 变为 `9`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_dequantizelinear_blocked` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[0, 2, 0, 0]` 和 `[0, 0, 0, 0]`？
