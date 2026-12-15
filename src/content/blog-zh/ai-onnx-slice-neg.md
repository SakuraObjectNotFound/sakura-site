---
title: "ONNX Slice：负值"
description: "改一个，动一个。可它们的下标也一样吗？在 ONNX Slice 的 test_slice_neg 样例里，x 展平后下标 500 处的值从 0.3827324 改为 1.382732，其余输入不动。"
pubDate: 2026-01-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

选区外元素的改动无法传到结果。

把输入 `x` 展平后，将索引 500 处的值从 `0.3827324` 改为 `1.382732`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[20, 10, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `starts` | `int64` | `[1]` | `0` |
| `ends` | `int64` | `[1]` | `-1` |
| `axes` | `int64` | `[1]` | `1` |
| `steps` | `int64` | `[1]` | `1` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_slice_neg", 500)
```

## 输出结果

```text
x[flat 500]: 0.3827324 -> 1.382732
y: [20, 9, 5] -> [20, 9, 5]
changed = 1
first [10, 0, 0]: 0.3827324 -> 1.382732
```

## 换一个输入位置

```python
probe("test_slice_neg", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [20, 9, 5] -> [20, 9, 5]
changed = 1
first [0, 0, 0]: 1.764052 -> 2.764052
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_slice_neg](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_slice_neg)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

在 `Slice` 的两次实验里，`changed` 都是 1。改输入索引 500，输出 `[10, 0, 0]` 从 `0.3827324` 变为 `1.382732`。改索引 0，变化移到了 `[0, 0, 0]`，从 `1.764052` 变为 `2.764052`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_slice_neg` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[10, 0, 0]` 和 `[0, 0, 0]`？
