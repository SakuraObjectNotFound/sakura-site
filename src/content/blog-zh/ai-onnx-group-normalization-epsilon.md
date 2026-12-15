---
title: "ONNX GroupNormalization：稳定项"
description: "输入只动一格，输出却有 8 处跟着起身。在 ONNX GroupNormalization 的 test_group_normalization_epsilon 样例里，x 展平后下标 24 处的值从 2.269755 改为 3.269755，其余输入不动。"
pubDate: 2026-09-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

同一归一化分组的元素共享统计量。

把输入 `x` 展平后，将索引 24 处的值从 `2.269755` 改为 `3.269755`。输出 `y` 有 8 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 2, 2]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `scale` | `float32` | `[4]` | `-1.613898, -0.2127403, -0.8954666, 0.3869025` |
| `bias` | `float32` | `[4]` | `-0.5108051, -1.180632, -0.02818223, 0.4283319` |

模型显式指定的属性为 `{"epsilon": 0.009999999776482582, "num_groups": 2}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_group_normalization_epsilon", 24)
```

## 输出结果

```text
x[flat 24]: 2.269755 -> 3.269755
y: [3, 4, 2, 2] -> [3, 4, 2, 2]
changed = 8
first [1, 2, 0, 0]: -1.435646 -> -1.787774
```

## 换一个输入位置

```python
probe("test_group_normalization_epsilon", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 2, 2] -> [3, 4, 2, 2]
changed = 8
first [0, 0, 0, 0]: -1.892878 -> -2.917282
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_group_normalization_epsilon](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_group_normalization_epsilon)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX GroupNormalization：分组归一化的单点扰动](/zh/blog/ai-onnx-group-normalization-example/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

在 `GroupNormalization` 中分别改动 `x` 的展平索引 24 和 0，`y` 各有 8 项变化，最先报告的坐标分别是 `[1, 2, 0, 0]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

对照 [`test_group_normalization_example`](/zh/blog/ai-onnx-group-normalization-example/) 时，我会先核对 `epsilon`。本例中这一项为 `0.009999999776482582`，对照例省略了这一项。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_group_normalization_epsilon` 里，若只记录 `first`，能判断这两组各 8 个位置有多少处重叠吗？还需要保存哪些索引？
