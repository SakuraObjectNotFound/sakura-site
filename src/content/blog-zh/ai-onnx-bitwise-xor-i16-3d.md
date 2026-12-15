---
title: "ONNX BitwiseXor：i16 3 维"
description: "只有一个位置的变化超过了容差。猜猜在哪儿？ONNX BitwiseXor（opset 18，test_bitwise_xor_i16_3d）中，x 展平后下标 30 处的值从 16946 改为 16947。"
pubDate: 2026-06-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

比较位模式时要同时核对操作数的位宽和广播形状。

把输入 `x` 展平后，将索引 30 处的值从 `16946` 改为 `16947`。输出 `bitwisexor` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `int16` | `[3, 4, 5]` | `29733, 235, -20596, -27576` |
| `y` | `int16` | `[3, 4, 5]` | `29733, 235, -20596, -27576` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_bitwise_xor_i16_3d", 30)
```

## 输出结果

```text
x[flat 30]: 16946 -> 16947
bitwisexor: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0 -> 1
```

## 换一个输入位置

```python
probe("test_bitwise_xor_i16_3d", 0)
```

```text
x[flat 0]: 29733 -> 29734
bitwisexor: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 0 -> 3
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_bitwise_xor_i16_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_bitwise_xor_i16_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX BitwiseXor：i32 2 维](/zh/blog/ai-onnx-bitwise-xor-i32-2d/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

在 `BitwiseXor` 的两次实验里，`changed` 都是 1。改输入索引 30，输出 `[1, 2, 0]` 从 `0` 变为 `1`。改索引 0，变化移到了 `[0, 0, 0]`，从 `0` 变为 `3`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_bitwise_xor_i16_3d` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2, 0]` 和 `[0, 0, 0]`？
