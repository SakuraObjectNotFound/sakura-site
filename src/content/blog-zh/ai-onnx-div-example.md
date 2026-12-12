---
title: "ONNX Div：张量除法的单点扰动"
description: "在 ONNX 14 号算子集中观察张量除法。固定 test_div_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-02-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

操作数类型及除数的取值决定哪些情况需要数值容差。

把输入 `x` 展平后，将索引 1 处的值从 `4` 改为 `5`。输出 `z` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[2]` | `3, 4` |
| `y` | `float32` | `[2]` | `1, 2` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_div_example", 1)
```

## 输出结果

```text
x[flat 1]: 4 -> 5
z: [2] -> [2]
changed = 1
first [1]: 2 -> 2.5
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_div_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_div_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感
我会先在输出 `z` 的 `[1]` 设检查点。该位置从 `2` 变到 `2.5`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`z` 有 1 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
