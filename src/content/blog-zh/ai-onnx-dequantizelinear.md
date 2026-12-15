---
title: "ONNX DequantizeLinear：线性反量化的单点扰动"
description: "输出端只留下一枚超过容差的脚印。在 ONNX DequantizeLinear 的 test_dequantizelinear 样例里，x 展平后下标 2 处的值从 128 改为 129，其余输入不动。"
pubDate: 2026-12-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

固定尺度时，相邻编码在输出中通常相差一个尺度步长。

把输入 `x` 展平后，将索引 2 处的值从 `128` 改为 `129`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `uint8` | `[4]` | `0, 3, 128, 255` |
| `x_scale` | `float32` | `[]` | `2` |
| `x_zero_point` | `uint8` | `[]` | `128` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_dequantizelinear", 2)
```

## 输出结果

```text
x[flat 2]: 128 -> 129
y: [4] -> [4]
changed = 1
first [2]: 0 -> 2
```

## 换一个输入位置

```python
probe("test_dequantizelinear", 0)
```

```text
x[flat 0]: 0 -> 1
y: [4] -> [4]
changed = 1
first [0]: -256 -> -254
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_dequantizelinear](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_dequantizelinear)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX DequantizeLinear：分块](/zh/blog/ai-onnx-dequantizelinear-blocked/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

在 `DequantizeLinear` 的两次实验里，`changed` 都是 1。改输入索引 2，输出 `[2]` 从 `0` 变为 `2`。改索引 0，变化移到了 `[0]`，从 `-256` 变为 `-254`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_dequantizelinear` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[2]` 和 `[0]`？
