---
title: "ONNX Add：广播"
description: "在 ONNX 14 号算子集中观察广播加法。固定 test_add_bcast 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-09-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

长度为一的维度可以广播到多个输出位置。

把输入 `x` 展平后，将索引 30 处的值从 `0.1549474` 改为 `1.154947`。输出 `sum` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `y` | `float32` | `[5]` | `-0.6724604, -0.3595532, -0.8131463, -1.726283` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_add_bcast", 30)
```

## 输出结果

```text
x[flat 30]: 0.1549474 -> 1.154947
sum: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: -0.517513 -> 0.482487
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_add_bcast](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_add_bcast)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Add：广播加法的单点扰动](/zh/blog/ai-onnx-add/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感
我会先在输出 `sum` 的 `[1, 2, 0]` 设检查点。该位置从 `-0.517513` 变到 `0.482487`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`sum` 有 59 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
