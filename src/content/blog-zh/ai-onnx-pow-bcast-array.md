---
title: "ONNX Pow：广播 数组"
description: "把两份输出叠起来，容差之外只亮一个点。ONNX Pow（opset 15，test_pow_bcast_array）中，x 展平后下标 3 处的值从 4 改为 5。"
pubDate: 2026-08-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

固定指数后，底数的符号和大小会影响结果。

把输入 `x` 展平后，将索引 3 处的值从 `4` 改为 `5`。输出 `z` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[2, 3]` | `1, 2, 3, 4` |
| `y` | `float32` | `[3]` | `1, 2, 3` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_pow_bcast_array", 3)
```

## 输出结果

```text
x[flat 3]: 4 -> 5
z: [2, 3] -> [2, 3]
changed = 1
first [1, 0]: 4 -> 5
```

## 换一个输入位置

```python
probe("test_pow_bcast_array", 0)
```

```text
x[flat 0]: 1 -> 2
z: [2, 3] -> [2, 3]
changed = 1
first [0, 0]: 1 -> 2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_pow_bcast_array](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_pow_bcast_array)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Pow：指数幂的单点扰动](/zh/blog/ai-onnx-pow/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

在 `Pow` 的两次实验里，`changed` 都是 1。改输入索引 3，输出 `[1, 0]` 从 `4` 变为 `5`。改索引 0，变化移到了 `[0, 0]`，从 `1` 变为 `2`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_pow_bcast_array` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 0]` 和 `[0, 0]`？
