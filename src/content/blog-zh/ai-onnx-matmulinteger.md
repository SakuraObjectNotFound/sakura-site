---
title: "ONNX MatMulInteger：整数矩阵乘法的单点扰动"
description: "谁说一人只能带一位朋友？输出端有 2 处变化。ONNX MatMulInteger（opset 10，test_matmulinteger）中，A 展平后下标 6 处的值从 9 改为 10。"
pubDate: 2026-01-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

和浮点结果对照之前，先核对整数累加器与零点。

把输入 `A` 展平后，将索引 6 处的值从 `9` 改为 `10`。输出 `Y` 有 2 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `A` | `uint8` | `[4, 3]` | `11, 7, 3, 10` |
| `B` | `uint8` | `[3, 2]` | `1, 4, 2, 5` |
| `a_zero_point` | `uint8` | `[1]` | `12` |
| `b_zero_point` | `uint8` | `[1]` | `0` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_matmulinteger", 6)
```

## 输出结果

```text
A[flat 6]: 9 -> 10
Y: [4, 2] -> [4, 2]
changed = 2
first [2, 0]: -50 -> -49
```

## 换一个输入位置

```python
probe("test_matmulinteger", 0)
```

```text
A[flat 0]: 11 -> 12
Y: [4, 2] -> [4, 2]
changed = 2
first [0, 0]: -38 -> -37
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_matmulinteger](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_matmulinteger)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

在 `MatMulInteger` 中分别改动 `A` 的展平索引 6 和 0，`Y` 各有 2 项变化，最先报告的坐标分别是 `[2, 0]` 和 `[0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_matmulinteger` 里，若只记录 `first`，能判断这两组各 2 个位置有多少处重叠吗？还需要保存哪些索引？
