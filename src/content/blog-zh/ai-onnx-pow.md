---
title: "ONNX Pow：指数幂的单点扰动，输入形状为 [3, 4, 5]"
description: "把两份输出叠起来，容差之外只亮一个点。ONNX Pow（opset 15，test_pow）中，x 展平后下标 30 处的值从 30 改为 31。"
pubDate: 2026-02-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

固定指数后，底数的符号和大小会影响结果。

把输入 `x` 展平后，将索引 30 处的值从 `30` 改为 `31`。输出 `z` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `0, 1, 2, 3` |
| `y` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_pow", 30)
```

## 输出结果

```text
x[flat 30]: 30 -> 31
z: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 1.693855 -> 1.702482
```

## 换一个输入位置

```python
probe("test_pow", 0)
```

```text
x[flat 0]: 0 -> 1
z: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 0 -> 1
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_pow](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_pow)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Pow：类型 float32 int32](/zh/blog/ai-onnx-pow-types-float32-int32/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

在 `Pow` 的两次实验里，`changed` 都是 1。改输入索引 30，输出 `[1, 2, 0]` 从 `1.693855` 变为 `1.702482`。改索引 0，变化移到了 `[0, 0, 0]`，从 `0` 变为 `1`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_pow` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2, 0]` 和 `[0, 0, 0]`？
