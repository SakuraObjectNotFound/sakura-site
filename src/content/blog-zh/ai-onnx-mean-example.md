---
title: "ONNX Mean：多张量逐点均值的单点扰动"
description: "在 ONNX 13 号算子集中观察多张量逐点均值。固定 test_mean_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-12-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

其他未变的输入会分摊单个输入的变化。

把输入 `data_0` 展平后，将索引 1 处的值从 `0` 改为 `1`。输出 `result` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data_0` | `float32` | `[3]` | `3, 0, 2` |
| `data_1` | `float32` | `[3]` | `1, 3, 4` |
| `data_2` | `float32` | `[3]` | `2, 6, 6` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_mean_example", 1)
```

## 输出结果

```text
data_0[flat 1]: 0 -> 1
result: [3] -> [3]
changed = 1
first [1]: 3 -> 3.333333
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_mean_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_mean_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Mean：单输入](/zh/blog/ai-onnx-mean-one-input/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感
我会先在输出 `result` 的 `[1]` 设检查点。该位置从 `3` 变到 `3.333333`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`result` 有 2 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
