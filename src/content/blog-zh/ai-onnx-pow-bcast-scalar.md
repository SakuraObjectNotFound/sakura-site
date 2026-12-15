---
title: "ONNX Pow：广播 标量"
description: "先猜变化会传多远。揭晓答案，输出只动了一处。在 ONNX Pow 的 test_pow_bcast_scalar 样例里，x 展平后下标 1 处的值从 2 改为 3，其余输入不动。"
pubDate: 2026-09-25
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
| `y` | `float32` | `[]` | `2` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_pow_bcast_scalar", 1)
```

## 输出结果

```text
x[flat 1]: 2 -> 3
z: [3] -> [3]
changed = 1
first [1]: 4 -> 9
```

## 换一个输入位置

```python
probe("test_pow_bcast_scalar", 0)
```

```text
x[flat 0]: 1 -> 2
z: [3] -> [3]
changed = 1
first [0]: 1 -> 4
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_pow_bcast_scalar](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_pow_bcast_scalar)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Pow：广播 数组](/zh/blog/ai-onnx-pow-bcast-array/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

在 `Pow` 的两次实验里，`changed` 都是 1。改输入索引 1，输出 `[1]` 从 `4` 变为 `9`。改索引 0，变化移到了 `[0]`，从 `1` 变为 `4`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_pow_bcast_scalar` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1]` 和 `[0]`？
