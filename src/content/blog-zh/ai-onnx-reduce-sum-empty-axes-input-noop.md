---
title: "ONNX ReduceSum：空 轴组 输入 保持原值"
description: "在 ONNX 13 号算子集中观察沿轴求和。固定 test_reduce_sum_empty_axes_input_noop 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-12-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

张量布局和归约轴决定每项进入哪个累加结果。

把输入 `data` 展平后，将索引 6 处的值从 `-1.248256` 改为 `-0.2482557`。输出 `reduced` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[3, 2, 2]` | `0.9762701, 4.303787, 2.055268, 0.8976637` |
| `axes` | `int64` | `[0]` | `[]` |

模型显式指定的属性为 `{"keepdims": 1, "noop_with_empty_axes": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_sum_empty_axes_input_noop", 6)
```

## 输出结果

```text
data[flat 6]: -1.248256 -> -0.2482557
reduced: [3, 2, 2] -> [3, 2, 2]
changed = 1
first [1, 1, 0]: -1.248256 -> -0.2482557
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_reduce_sum_empty_axes_input_noop](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_sum_empty_axes_input_noop)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ReduceSum：移除归约轴](/zh/blog/ai-onnx-reduce-sum-do-not-keepdims-example/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感
我会先在输出 `reduced` 的 `[1, 1, 0]` 设检查点。该位置从 `-1.248256` 变到 `-0.2482557`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`reduced` 有 11 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
