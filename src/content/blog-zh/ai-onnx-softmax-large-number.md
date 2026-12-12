---
title: "ONNX Softmax：大数输入"
description: "在 ONNX 13 号算子集中观察归一化概率。固定 test_softmax_large_number 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-07-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

改一个原始分数也可能移动同一切片中其他类别的概率。

把输入 `x` 展平后，将索引 4 处的值从 `10000` 改为 `10001`。输出 `y` 有 4 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[2, 4]` | `0, 1, 2, 3` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_softmax_large_number", 4)
```

## 输出结果

```text
x[flat 4]: 10000 -> 10001
y: [2, 4] -> [2, 4]
changed = 4
first [1, 0]: 0.0320586 -> 0.08259454
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_softmax_large_number](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_softmax_large_number)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Softmax：默认参数 轴](/zh/blog/ai-onnx-softmax-default-axis/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感
我会先在输出 `y` 的 `[1, 0]` 设检查点。该位置从 `0.0320586` 变到 `0.08259454`，同一输出共有 4 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`y` 有 4 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
