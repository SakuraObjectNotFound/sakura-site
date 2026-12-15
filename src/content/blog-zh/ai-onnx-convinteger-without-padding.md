---
title: "ONNX ConvInteger：不填充"
description: "在 ONNX ConvInteger 的 test_convinteger_without_padding 样例里，x 展平后下标 4 处的值从 6 改为 7，其余输入不动。只动了一个数，输出却要画 4 个圈才能标完。"
pubDate: 2026-09-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

输入与权重各自的零点会影响整数乘积的累加。

把输入 `x` 展平后，将索引 4 处的值从 `6` 改为 `7`。输出 `y` 有 4 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `uint8` | `[1, 1, 3, 3]` | `2, 3, 4, 5` |
| `w` | `uint8` | `[1, 1, 2, 2]` | `1, 1, 1, 1` |
| `x_zero_point` | `uint8` | `[]` | `1` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_convinteger_without_padding", 4)
```

## 输出结果

```text
x[flat 4]: 6 -> 7
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 4
first [0, 0, 0, 0]: 12 -> 13
```

## 换一个输入位置

```python
probe("test_convinteger_without_padding", 0)
```

```text
x[flat 0]: 2 -> 3
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 1
first [0, 0, 0, 0]: 12 -> 13
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_convinteger_without_padding](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_convinteger_without_padding)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ConvInteger：填充](/zh/blog/ai-onnx-convinteger-with-padding/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

每次都重新加载 `ConvInteger` 的原始输入。改 `x` 的展平索引 4（`6` 到 `7`），`y` 有 4 项变化。改索引 0（`2` 到 `3`），变化的有 1 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_convinteger_without_padding` 中，若把索引 4 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
