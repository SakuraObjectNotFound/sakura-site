---
title: "ONNX DequantizeLinear：轴"
description: "输出端的独角戏，变动只落在一个位置。ONNX DequantizeLinear（opset 23，test_dequantizelinear_axis）中，x 展平后下标 9 处的值从 87 改为 88。"
pubDate: 2026-06-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

固定尺度时，相邻编码在输出中通常相差一个尺度步长。

把输入 `x` 展平后，将索引 9 处的值从 `87` 改为 `88`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `uint8` | `[1, 3, 3, 2]` | `3, 89, 34, 200` |
| `x_scale` | `float32` | `[3]` | `2, 4, 5` |
| `x_zero_point` | `uint8` | `[3]` | `84, 24, 196` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_dequantizelinear_axis", 9)
```

## 输出结果

```text
x[flat 9]: 87 -> 88
y: [1, 3, 3, 2] -> [1, 3, 3, 2]
changed = 1
first [0, 1, 1, 1]: 252 -> 256
```

## 换一个输入位置

```python
probe("test_dequantizelinear_axis", 0)
```

```text
x[flat 0]: 3 -> 4
y: [1, 3, 3, 2] -> [1, 3, 3, 2]
changed = 1
first [0, 0, 0, 0]: -162 -> -160
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_dequantizelinear_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_dequantizelinear_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX DequantizeLinear：e4m3fn](/zh/blog/ai-onnx-dequantizelinear-e4m3fn/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

在 `DequantizeLinear` 的两次实验里，`changed` 都是 1。改输入索引 9，输出 `[0, 1, 1, 1]` 从 `252` 变为 `256`。改索引 0，变化移到了 `[0, 0, 0, 0]`，从 `-162` 变为 `-160`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_dequantizelinear_axis` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[0, 1, 1, 1]` 和 `[0, 0, 0, 0]`？
