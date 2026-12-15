---
title: "ONNX DequantizeLinear：e5m2"
description: "输出端的独角戏，变动只落在一个位置。ONNX DequantizeLinear（opset 23，test_dequantizelinear_e5m2）中，x 展平后下标 2 处的值从 60 改为 61。"
pubDate: 2026-07-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

固定尺度时，相邻编码在输出中通常相差一个尺度步长。

把输入 `x` 展平后，将索引 2 处的值从 `60` 改为 `61`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `(numpy.uint8, [('e5m2', 'u1')])` | `[5]` | `0, 56, 60, 122` |
| `x_scale` | `float32` | `[]` | `2` |

模型显式指定的属性为 `{"axis": 0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_dequantizelinear_e5m2", 2)
```

## 输出结果

```text
x[flat 2]: 60 -> 61
y: [5] -> [5]
changed = 1
first [2]: 2 -> 2.5
```

## 换一个输入位置

```python
probe("test_dequantizelinear_e5m2", 0)
```

```text
x[flat 0]: 0 -> 1
y: [5] -> [5]
changed = 1
first [0]: 0 -> 3.051758e-05
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_dequantizelinear_e5m2](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_dequantizelinear_e5m2)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX DequantizeLinear：轴](/zh/blog/ai-onnx-dequantizelinear-axis/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

在 `DequantizeLinear` 的两次实验里，`changed` 都是 1。改输入索引 2，输出 `[2]` 从 `2` 变为 `2.5`。改索引 0，变化移到了 `[0]`，从 `0` 变为 `3.051758e-05`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_dequantizelinear_e5m2` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[2]` 和 `[0]`？
