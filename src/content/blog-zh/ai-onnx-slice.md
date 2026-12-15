---
title: "ONNX Slice：对轴切片的单点扰动"
description: "ONNX Slice（opset 13，test_slice）中，x 展平后下标 500 处的值从 0.3827324 改为 1.382732。改动有凭有据，输出却没露出超过容差的破绽。"
pubDate: 2026-09-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

选区外元素的改动无法传到结果。

把输入 `x` 展平后，将索引 500 处的值从 `0.3827324` 改为 `1.382732`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[20, 10, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `starts` | `int64` | `[2]` | `0, 0` |
| `ends` | `int64` | `[2]` | `3, 10` |
| `axes` | `int64` | `[2]` | `0, 1` |
| `steps` | `int64` | `[2]` | `1, 1` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_slice", 500)
```

## 输出结果

```text
x[flat 500]: 0.3827324 -> 1.382732
y: [3, 10, 5] -> [3, 10, 5]
changed = 0
```

## 换一个输入位置

```python
probe("test_slice", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 10, 5] -> [3, 10, 5]
changed = 1
first [0, 0, 0]: 1.764052 -> 2.764052
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_slice](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_slice)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Slice：负轴](/zh/blog/ai-onnx-slice-negative-axes/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

每次都重新加载 `Slice` 的原始输入。改 `x` 的展平索引 500（`0.3827324` 到 `1.382732`），`y` 没有一项变化。改索引 0（`1.764052` 到 `2.764052`），变化的有 1 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_slice` 中，若把索引 500 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
