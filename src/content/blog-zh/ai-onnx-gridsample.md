---
title: "ONNX GridSample：网格采样的单点扰动"
description: "在 ONNX 22 号算子集中观察网格采样。固定 test_gridsample 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-02-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

插值和越界处理决定每个输出使用哪些来源像素。

把输入 `X` 展平后，将索引 8 处的值从 `8` 改为 `9`。输出 `Y` 有 6 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 4, 4]` | `0, 1, 2, 3` |
| `Grid` | `float32` | `[1, 6, 6, 2]` | `-1, -1, -0.6, -1` |

模型显式指定的属性为 `{"align_corners": 0, "mode": "linear", "padding_mode": "zeros"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gridsample", 8)
```

## 输出结果

```text
X[flat 8]: 8 -> 9
Y: [1, 1, 6, 6] -> [1, 1, 6, 6]
changed = 6
first [0, 0, 2, 0]: 2.2 -> 2.25
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gridsample](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gridsample)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感
我会先在输出 `Y` 的 `[0, 0, 2, 0]` 设检查点。该位置从 `2.2` 变到 `2.25`，同一输出共有 6 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`Y` 有 30 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
