---
title: "ONNX Sub：广播减法的单点扰动，输入形状为 [3, 4, 5]"
description: "输入换了个数，输出也恰好只换了一个。巧合吗？在 ONNX Sub 的 test_sub 样例里，x 展平后下标 30 处的值从 0.1549474 改为 1.154947，其余输入不动。"
pubDate: 2026-09-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

两个操作数的顺序决定残差的符号。

把输入 `x` 展平后，将索引 30 处的值从 `0.1549474` 改为 `1.154947`。输出 `z` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `y` | `float32` | `[3, 4, 5]` | `-0.6724604, -0.3595532, -0.8131463, -1.726283` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_sub", 30)
```

## 输出结果

```text
x[flat 30]: 0.1549474 -> 1.154947
z: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0.5581244 -> 1.558124
```

## 换一个输入位置

```python
probe("test_sub", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
z: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 2.436513 -> 3.436513
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_sub](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sub)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Sub：广播减法的单点扰动](/zh/blog/ai-onnx-sub-example/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

在 `Sub` 的两次实验里，`changed` 都是 1。改输入索引 30，输出 `[1, 2, 0]` 从 `0.5581244` 变为 `1.558124`。改索引 0，变化移到了 `[0, 0, 0]`，从 `2.436513` 变为 `3.436513`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_sub` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2, 0]` 和 `[0, 0, 0]`？
