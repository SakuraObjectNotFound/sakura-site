---
title: "ONNX Round：最近整数舍入的单点扰动"
description: "在 ONNX Round 的 test_round 样例里，x 展平后下标 7 处的值从 2.5 改为 3.5，其余输入不动。谁跟着变了？逐项点名，输出里只有一个位置应声。"
pubDate: 2026-03-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

除了远离中点的输入，也要给恰好处于中点的数留一组测试。

把输入 `x` 展平后，将索引 7 处的值从 `2.5` 改为 `3.5`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[15]` | `0.1, 0.5, 0.9, 1.2` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_round", 7)
```

## 输出结果

```text
x[flat 7]: 2.5 -> 3.5
y: [15] -> [15]
changed = 1
first [7]: 2 -> 4
```

## 换一个输入位置

```python
probe("test_round", 0)
```

```text
x[flat 0]: 0.1 -> 1.1
y: [15] -> [15]
changed = 1
first [0]: 0 -> 1
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_round](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_round)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

在 `Round` 的两次实验里，`changed` 都是 1。改输入索引 7，输出 `[7]` 从 `2` 变为 `4`。改索引 0，变化移到了 `[0]`，从 `0` 变为 `1`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_round` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[7]` 和 `[0]`？
