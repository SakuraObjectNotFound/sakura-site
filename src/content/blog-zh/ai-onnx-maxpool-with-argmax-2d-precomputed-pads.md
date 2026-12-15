---
title: "ONNX MaxPool：含 argmax 2 维 固定样本 填充"
description: "只动了一个数，输出却要画 2 个圈才能标完。ONNX MaxPool（opset 22，test_maxpool_with_argmax_2d_precomputed_pads）中，x 展平后下标 12 处的值从 13 改为 14。"
pubDate: 2026-02-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

值或索引的胜出者更替时，窗口输出才可能变化。

把输入 `x` 展平后，将索引 12 处的值从 `13` 改为 `14`。输出 `y` 有 1 个位置的数值发生变化。输出 `z` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 5, 5]` | `1, 2, 3, 4` |

模型显式指定的属性为 `{"kernel_shape": [5, 5], "pads": [2, 2, 2, 2]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_maxpool_with_argmax_2d_precomputed_pads", 12)
```

## 输出结果

```text
x[flat 12]: 13 -> 14
y: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 1
first [0, 0, 0, 0]: 13 -> 14
z: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 1
first [0, 0, 0, 1]: 13 -> 12
```

## 换一个输入位置

```python
probe("test_maxpool_with_argmax_2d_precomputed_pads", 0)
```

```text
x[flat 0]: 1 -> 2
y: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 0
z: [1, 1, 5, 5] -> [1, 1, 5, 5]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_maxpool_with_argmax_2d_precomputed_pads](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_maxpool_with_argmax_2d_precomputed_pads)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX MaxPool：2 维 向上取整](/zh/blog/ai-onnx-maxpool-2d-ceil/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

每次都重新加载 `MaxPool` 的原始输入。改 `x` 的展平索引 12（`13` 到 `14`），`y` 有 1 项变化。改索引 0（`1` 到 `2`），没有一项变化。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

我还会把 `test_maxpool_with_argmax_2d_precomputed_pads` 和 [`test_maxpool_2d_precomputed_pads`](/zh/blog/ai-onnx-maxpool-2d-precomputed-pads/) 的第一次运行并排看。若只留下输出形状和变化数量，能从记录里认出用的是哪一份输入吗？

## 思考

在 `test_maxpool_with_argmax_2d_precomputed_pads` 中，若把索引 12 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
