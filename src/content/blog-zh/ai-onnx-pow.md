---
title: "ONNX Pow：指数幂的单点扰动 (Pow)"
description: "在 ONNX 15 号算子集中观察指数幂。固定 test_pow 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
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

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_pow](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_pow)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Pow：类型 float32 int32](/zh/blog/ai-onnx-pow-types-float32-int32/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感
我会先在输出 `z` 的 `[1, 2, 0]` 设检查点。该位置从 `1.693855` 变到 `1.702482`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`z` 有 59 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
