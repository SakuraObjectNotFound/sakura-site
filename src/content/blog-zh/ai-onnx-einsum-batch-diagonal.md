---
title: "ONNX Einsum：批量提取对角线"
description: "只揪出一个变化的位置，也值得顺着下标走一遍。在 ONNX Einsum 的 test_einsum_batch_diagonal 样例里，x 展平后下标 37 处的值从 1.20238 改为 2.20238，其余输入不动。"
pubDate: 2026-08-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

重复出现和从输出省略的下标决定沿哪些轴求和。

把输入 `x` 展平后，将索引 37 处的值从 `1.20238` 改为 `2.20238`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float64` | `[3, 5, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

模型显式指定的属性为 `{"equation": "...ii ->...i"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_einsum_batch_diagonal", 37)
```

## 输出结果

```text
x[flat 37]: 1.20238 -> 2.20238
y: [3, 5] -> [3, 5]
changed = 1
first [1, 2]: 1.20238 -> 2.20238
```

## 换一个输入位置

```python
probe("test_einsum_batch_diagonal", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 5] -> [3, 5]
changed = 1
first [0, 0]: 1.764052 -> 2.764052
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_einsum_batch_diagonal](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_einsum_batch_diagonal)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Einsum：求和](/zh/blog/ai-onnx-einsum-sum/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

在 `Einsum` 的两次实验里，`changed` 都是 1。改输入索引 37，输出 `[1, 2]` 从 `1.20238` 变为 `2.20238`。改索引 0，变化移到了 `[0, 0]`，从 `1.764052` 变为 `2.764052`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_einsum_batch_diagonal` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2]` 和 `[0, 0]`？
