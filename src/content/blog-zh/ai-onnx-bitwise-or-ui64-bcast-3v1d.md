---
title: "ONNX BitwiseOr：ui64 广播 3 维与 1 维广播"
description: "输出集体保密，容差之外找不到一条线索。ONNX BitwiseOr（opset 18，test_bitwise_or_ui64_bcast_3v1d）中，x 展平后下标 30 处的值从 732152370 改为 732152371。"
pubDate: 2026-01-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

另一侧已经置一的位会保持为一。

把输入 `x` 展平后，将索引 30 处的值从 `732152370` 改为 `732152371`。输出 `bitwiseor` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `uint64` | `[3, 4, 5]` | `1791095845, 2135392491, 946286476, 1857819720` |
| `y` | `uint64` | `[5]` | `1791095845, 2135392491, 946286476, 1857819720` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_bitwise_or_ui64_bcast_3v1d", 30)
```

## 输出结果

```text
x[flat 30]: 732152370 -> 732152371
bitwiseor: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## 换一个输入位置

```python
probe("test_bitwise_or_ui64_bcast_3v1d", 0)
```

```text
x[flat 0]: 1791095845 -> 1791095846
bitwiseor: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 1791095845 -> 1791095847
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_bitwise_or_ui64_bcast_3v1d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_bitwise_or_ui64_bcast_3v1d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

每次都重新加载 `BitwiseOr` 的原始输入。改 `x` 的展平索引 30（`732152370` 到 `732152371`），`bitwiseor` 没有一项变化。改索引 0（`1791095845` 到 `1791095846`），变化的有 1 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_bitwise_or_ui64_bcast_3v1d` 中，若把索引 30 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
