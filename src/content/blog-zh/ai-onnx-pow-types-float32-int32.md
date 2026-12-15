---
title: "ONNX Pow：类型 float32 int32"
description: "改一个，动一个。可它们的下标也一样吗？在 ONNX Pow 的 test_pow_types_float32_int32 样例里，x 展平后下标 1 处的值从 2 改为 3，其余输入不动。"
pubDate: 2026-02-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

固定指数后，底数的符号和大小会影响结果。

把输入 `x` 展平后，将索引 1 处的值从 `2` 改为 `3`。输出 `z` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3]` | `1, 2, 3` |
| `y` | `int32` | `[3]` | `4, 5, 6` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_pow_types_float32_int32", 1)
```

## 输出结果

```text
x[flat 1]: 2 -> 3
z: [3] -> [3]
changed = 1
first [1]: 32 -> 243
```

## 换一个输入位置

```python
probe("test_pow_types_float32_int32", 0)
```

```text
x[flat 0]: 1 -> 2
z: [3] -> [3]
changed = 1
first [0]: 1 -> 16
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_pow_types_float32_int32](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_pow_types_float32_int32)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Pow：类型 int32 int32](/zh/blog/ai-onnx-pow-types-int32-int32/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

在 `Pow` 的两次实验里，`changed` 都是 1。改输入索引 1，输出 `[1]` 从 `32` 变为 `243`。改索引 0，变化移到了 `[0]`，从 `1` 变为 `16`。只检查变化数量，坐标写错了也察觉不到。

还有一组可以对照的输入。本例是 `float32 [3], int32 [3]`，[`test_pow_types_int32_int32`](/zh/blog/ai-onnx-pow-types-int32-int32/) 用的是 `int32 [3], int32 [3]`。两边都按展平索引改值，先把索引还原成坐标再比较。

## 思考

给 `test_pow_types_float32_int32` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1]` 和 `[0]`？
