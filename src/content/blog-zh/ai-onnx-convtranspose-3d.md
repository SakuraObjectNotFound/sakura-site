---
title: "ONNX ConvTranspose：3 维"
description: "在 ONNX 22 号算子集中观察转置卷积。固定 test_convtranspose_3d 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-03-21
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个输入位置会沿卷积核覆盖的范围向输出分配贡献。

把输入 `X` 展平后，将索引 30 处的值从 `30` 改为 `31`。输出 `Y` 有 54 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 3, 4, 5]` | `0, 1, 2, 3` |
| `W` | `float32` | `[1, 2, 3, 3, 3]` | `1, 1, 1, 1` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_convtranspose_3d", 30)
```

## 输出结果

```text
X[flat 30]: 30 -> 31
Y: [1, 2, 5, 6, 7] -> [1, 2, 5, 6, 7]
changed = 54
first [0, 0, 1, 2, 0]: 90 -> 91
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_convtranspose_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_convtranspose_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ConvTranspose：填充](/zh/blog/ai-onnx-convtranspose-pad/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感
我会先在输出 `Y` 的 `[0, 0, 1, 2, 0]` 设检查点。该位置从 `90` 变到 `91`，同一输出共有 54 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`Y` 有 366 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
