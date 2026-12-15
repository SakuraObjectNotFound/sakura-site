---
title: "ONNX Einsum：计算向量内积"
description: "谁跟着变了？逐项点名，输出里只有一个位置应声。在 ONNX Einsum 的 test_einsum_inner_prod 样例里，x 展平后下标 2 处的值从 0.978738 改为 1.978738，其余输入不动。"
pubDate: 2026-08-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

重复出现和从输出省略的下标决定沿哪些轴求和。

把输入 `x` 展平后，将索引 2 处的值从 `0.978738` 改为 `1.978738`。输出 `z` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float64` | `[5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `y` | `float64` | `[5]` | `-0.9772779, 0.9500884, -0.1513572, -0.1032189` |

模型显式指定的属性为 `{"equation": "i,i"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_einsum_inner_prod", 2)
```

## 输出结果

```text
x[flat 2]: 0.978738 -> 1.978738
z: [] -> []
changed = 1
first []: -0.9564096 -> -1.107767
```

## 换一个输入位置

```python
probe("test_einsum_inner_prod", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
z: [] -> []
changed = 1
first []: -0.9564096 -> -1.933687
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_einsum_inner_prod](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_einsum_inner_prod)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Einsum：批次 对角线](/zh/blog/ai-onnx-einsum-batch-diagonal/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

分别改动展平索引 2 和 0，两次变化都出现在 `z` 的 `[]`。这个位置从原来的 `-0.9564096` 分别变成 `-1.107767` 和 `-1.933687`。一个输出位置可以对多处输入作出反应。

## 思考

在 `test_einsum_inner_prod` 里同时改动这两个位置，`[]` 的变化量能从两次单独实验相加得到吗？
