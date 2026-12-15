---
title: "ONNX DequantizeLinear：e4m3fn 零点"
description: "把两份输出叠起来，容差之外只亮一个点。ONNX DequantizeLinear（opset 23，test_dequantizelinear_e4m3fn_zero_point）中，x 展平后下标 2 处的值从 56 改为 57。"
pubDate: 2026-02-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

固定尺度时，相邻编码在输出中通常相差一个尺度步长。

把输入 `x` 展平后，将索引 2 处的值从 `56` 改为 `57`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `(numpy.uint8, [('e4m3fn', 'u1')])` | `[5]` | `0, 48, 56, 126` |
| `x_scale` | `float32` | `[]` | `2` |
| `zero_point` | `(numpy.uint8, [('e4m3fn', 'u1')])` | `[1]` | `0` |

模型显式指定的属性为 `{"axis": 0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_dequantizelinear_e4m3fn_zero_point", 2)
```

## 输出结果

```text
x[flat 2]: 56 -> 57
y: [5] -> [5]
changed = 1
first [2]: 2 -> 2.25
```

## 换一个输入位置

```python
probe("test_dequantizelinear_e4m3fn_zero_point", 0)
```

```text
x[flat 0]: 0 -> 1
y: [5] -> [5]
changed = 1
first [0]: 0 -> 0.00390625
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_dequantizelinear_e4m3fn_zero_point](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_dequantizelinear_e4m3fn_zero_point)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

在 `DequantizeLinear` 的两次实验里，`changed` 都是 1。改输入索引 2，输出 `[2]` 从 `2` 变为 `2.25`。改索引 0，变化移到了 `[0]`，从 `0` 变为 `0.00390625`。只检查变化数量，坐标写错了也察觉不到。

还有一组可以对照的输入。本例是 `(numpy.uint8, [('e4m3fn', 'u1')]) [5], float32 [], (numpy.uint8, [('e4m3fn', 'u1')]) [1]`，[`test_dequantizelinear_e4m3fn`](/zh/blog/ai-onnx-dequantizelinear-e4m3fn/) 用的是 `(numpy.uint8, [('e4m3fn', 'u1')]) [5], float32 []`。两边都按展平索引改值，先把索引还原成坐标再比较。

## 思考

给 `test_dequantizelinear_e4m3fn_zero_point` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[2]` 和 `[0]`？
