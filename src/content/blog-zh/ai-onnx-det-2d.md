---
title: "ONNX Det：2 维"
description: "在 ONNX 22 号算子集中观察矩阵行列式。固定 test_det_2d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-01-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

单个矩阵元素造成的变化通过余子式与其他元素相联系。

把输入 `x` 展平后，将索引 2 处的值从 `2` 改为 `3`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[2, 2]` | `0, 1, 2, 3` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_det_2d", 2)
```

## 输出结果

```text
x[flat 2]: 2 -> 3
y: [] -> []
changed = 1
first []: -2 -> -3
```

## 换一个输入位置

```python
probe("test_det_2d", 0)
```

```text
x[flat 0]: 0 -> 1
y: [] -> []
changed = 1
first []: -2 -> 1
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_det_2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_det_2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

分别改动展平索引 2 和 0，两次变化都出现在 `y` 的 `[]`。这个位置从原来的 `-2` 分别变成 `-3` 和 `1`。一个输出位置可以对多处输入作出反应。

## 思考

在 `test_det_2d` 里同时改动这两个位置，`[]` 的变化量能从两次单独实验相加得到吗？
