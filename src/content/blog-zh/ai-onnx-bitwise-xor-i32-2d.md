---
title: "ONNX BitwiseXor：i32 2 维"
description: "改一个，动一个。可它们的下标也一样吗？在 ONNX BitwiseXor 的 test_bitwise_xor_i32_2d 样例里，x 展平后下标 6 处的值从 -848975157 改为 -848975156，其余输入不动。"
pubDate: 2026-04-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

比较位模式时要同时核对操作数的位宽和广播形状。

把输入 `x` 展平后，将索引 6 处的值从 `-848975157` 改为 `-848975156`。输出 `bitwisexor` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `int32` | `[3, 4]` | `-356387803, 2135392491, 946286476, 1857819720` |
| `y` | `int32` | `[3, 4]` | `-356387803, 2135392491, 946286476, 1857819720` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_bitwise_xor_i32_2d", 6)
```

## 输出结果

```text
x[flat 6]: -848975157 -> -848975156
bitwisexor: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: 0 -> 7
```

## 换一个输入位置

```python
probe("test_bitwise_xor_i32_2d", 0)
```

```text
x[flat 0]: -356387803 -> -356387802
bitwisexor: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: 0 -> 3
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_bitwise_xor_i32_2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_bitwise_xor_i32_2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX BitwiseXor：ui64 广播 3 维与 1 维广播](/zh/blog/ai-onnx-bitwise-xor-ui64-bcast-3v1d/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

在 `BitwiseXor` 的两次实验里，`changed` 都是 1。改输入索引 6，输出 `[1, 2]` 从 `0` 变为 `7`。改索引 0，变化移到了 `[0, 0]`，从 `0` 变为 `3`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_bitwise_xor_i32_2d` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2]` 和 `[0, 0]`？
