---
title: "ONNX LpPool：2 维 膨胀率"
description: "在 ONNX LpPool 的 test_lppool_2d_dilations 样例里，x 展平后下标 8 处的值从 9 改为 10，其余输入不动。输入换了个数，输出也恰好只换了一个。巧合吗？"
pubDate: 2026-06-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

池化区域决定哪些窗口包含改动位置。

把输入 `x` 展平后，将索引 8 处的值从 `9` 改为 `10`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 4, 4]` | `1, 2, 3, 4` |

模型显式指定的属性为 `{"dilations": [2, 2], "kernel_shape": [2, 2], "p": 2, "strides": [1, 1]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_lppool_2d_dilations", 8)
```

## 输出结果

```text
x[flat 8]: 9 -> 10
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 1
first [0, 0, 0, 0]: 14.56022 -> 15.19868
```

## 换一个输入位置

```python
probe("test_lppool_2d_dilations", 0)
```

```text
x[flat 0]: 1 -> 2
y: [1, 1, 2, 2] -> [1, 1, 2, 2]
changed = 1
first [0, 0, 0, 0]: 14.56022 -> 14.66288
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_lppool_2d_dilations](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_lppool_2d_dilations)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX LpPool：2 维 首侧补齐](/zh/blog/ai-onnx-lppool-2d-same-lower/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

分别改动展平索引 8 和 0，两次变化都出现在 `y` 的 `[0, 0, 0, 0]`。这个位置从原来的 `14.56022` 分别变成 `15.19868` 和 `14.66288`。一个输出位置可以对多处输入作出反应。

## 思考

在 `test_lppool_2d_dilations` 里同时改动这两个位置，`[0, 0, 0, 0]` 的变化量能从两次单独实验相加得到吗？
