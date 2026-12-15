---
title: "ONNX CumSum：沿轴 0 处理 2 维张量"
description: "在 ONNX CumSum 的 test_cumsum_2d_axis_0 样例里，x 展平后下标 3 处的值从 4 改为 5，其余输入不动。只有一个位置的变化超过了容差。猜猜在哪儿？"
pubDate: 2026-05-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

轴和方向决定后续哪些位置继承本次改动。

把输入 `x` 展平后，将索引 3 处的值从 `4` 改为 `5`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float64` | `[2, 3]` | `1, 2, 3, 4` |
| `axis` | `int32` | `[]` | `0` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_cumsum_2d_axis_0", 3)
```

## 输出结果

```text
x[flat 3]: 4 -> 5
y: [2, 3] -> [2, 3]
changed = 1
first [1, 0]: 5 -> 6
```

## 换一个输入位置

```python
probe("test_cumsum_2d_axis_0", 0)
```

```text
x[flat 0]: 1 -> 2
y: [2, 3] -> [2, 3]
changed = 2
first [0, 0]: 1 -> 2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_cumsum_2d_axis_0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_cumsum_2d_axis_0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX CumSum：1 维 逆向](/zh/blog/ai-onnx-cumsum-1d-reverse/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

每次都重新加载 `CumSum` 的原始输入。改 `x` 的展平索引 3（`4` 到 `5`），`y` 有 1 项变化。改索引 0（`1` 到 `2`），变化的有 2 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_cumsum_2d_axis_0` 中，若把索引 3 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
