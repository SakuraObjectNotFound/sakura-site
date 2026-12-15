---
title: "ONNX BitwiseOr：i16 4 维"
description: "只揪出一个变化的位置，也值得顺着下标走一遍。ONNX BitwiseOr（opset 18，test_bitwise_or_i16_4d）中，x 展平后下标 180 处的值从 92 改为 93。"
pubDate: 2026-02-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

另一侧已经置一的位会保持为一。

把输入 `x` 展平后，将索引 180 处的值从 `92` 改为 `93`。输出 `bitwiseor` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `int8` | `[3, 4, 5, 6]` | `-91, 107, 12, -56` |
| `y` | `int8` | `[3, 4, 5, 6]` | `-91, 107, 12, -56` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_bitwise_or_i16_4d", 180)
```

## 输出结果

```text
x[flat 180]: 92 -> 93
bitwiseor: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 1
first [1, 2, 0, 0]: 92 -> 93
```

## 换一个输入位置

```python
probe("test_bitwise_or_i16_4d", 0)
```

```text
x[flat 0]: -91 -> -90
bitwiseor: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 1
first [0, 0, 0, 0]: -91 -> -89
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_bitwise_or_i16_4d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_bitwise_or_i16_4d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX BitwiseOr：ui64 广播 3 维与 1 维广播](/zh/blog/ai-onnx-bitwise-or-ui64-bcast-3v1d/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

在 `BitwiseOr` 的两次实验里，`changed` 都是 1。改输入索引 180，输出 `[1, 2, 0, 0]` 从 `92` 变为 `93`。改索引 0，变化移到了 `[0, 0, 0, 0]`，从 `-91` 变为 `-89`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_bitwise_or_i16_4d` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2, 0, 0]` 和 `[0, 0, 0, 0]`？
