---
title: "ONNX BitwiseAnd：i16 3 维"
description: "改动有凭有据，输出却没露出超过容差的破绽。在 ONNX BitwiseAnd 的 test_bitwise_and_i16_3d 样例里，x 展平后下标 30 处的值从 16946 改为 16947，其余输入不动。"
pubDate: 2026-01-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

掩码里为零的位会抹掉结果同一位上的变化。

把输入 `x` 展平后，将索引 30 处的值从 `16946` 改为 `16947`。输出 `bitwiseand` 的数值都在允许的误差范围内。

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

probe("test_bitwise_and_i16_3d", 30)
```

## 输出结果

```text
x[flat 30]: 16946 -> 16947
bitwiseand: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## 换一个输入位置

```python
probe("test_bitwise_and_i16_3d", 0)
```

```text
x[flat 0]: 29733 -> 29734
bitwiseand: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 29733 -> 29732
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_bitwise_and_i16_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_bitwise_and_i16_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

每次都重新加载 `BitwiseAnd` 的原始输入。改 `x` 的展平索引 30（`16946` 到 `16947`），`bitwiseand` 没有一项变化。改索引 0（`29733` 到 `29734`），变化的有 1 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_bitwise_and_i16_3d` 中，若把索引 30 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
