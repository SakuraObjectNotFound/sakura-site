---
title: "ONNX Concat：1 维 轴 0"
description: "在 ONNX 13 号算子集中观察沿指定轴拼接。固定 test_concat_1d_axis_0 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-02-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

拼接轴决定每个来源在输出中的起点。

把输入 `value0` 展平后，将索引 1 处的值从 `2` 改为 `3`。输出 `output` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `value0` | `float32` | `[2]` | `1, 2` |
| `value1` | `float32` | `[2]` | `3, 4` |

模型显式指定的属性为 `{"axis": 0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_concat_1d_axis_0", 1)
```

## 输出结果

```text
value0[flat 1]: 2 -> 3
output: [4] -> [4]
changed = 1
first [1]: 2 -> 3
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_concat_1d_axis_0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_concat_1d_axis_0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Concat：3 维 轴 2](/zh/blog/ai-onnx-concat-3d-axis-2/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感
我会先在输出 `output` 的 `[1]` 设检查点。该位置从 `2` 变到 `3`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`output` 有 3 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
