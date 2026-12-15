---
title: "ONNX Sign：数值符号的单点扰动"
description: "输入换了个数，输出也恰好只换了一个。巧合吗？在 ONNX Sign 的 test_sign 样例里，x 展平后下标 5 处的值从 0 改为 1，其余输入不动。"
pubDate: 2026-05-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

对有限输入，跨过零才有机会改变符号类别。

把输入 `x` 展平后，将索引 5 处的值从 `0` 改为 `1`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[11]` | `-5, -4, -3, -2` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_sign", 5)
```

## 输出结果

```text
x[flat 5]: 0 -> 1
y: [11] -> [11]
changed = 1
first [5]: 0 -> 1
```

## 换一个输入位置

```python
probe("test_sign", 0)
```

```text
x[flat 0]: -5 -> -4
y: [11] -> [11]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_sign](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sign)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

每次都重新加载 `Sign` 的原始输入。改 `x` 的展平索引 5（`0` 到 `1`），`y` 有 1 项变化。改索引 0（`-5` 到 `-4`），没有一项变化。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_sign` 中，若把索引 5 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
