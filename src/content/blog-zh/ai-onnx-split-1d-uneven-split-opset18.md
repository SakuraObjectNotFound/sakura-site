---
title: "ONNX Split：算子集 18 中的 1 维不等长拆分"
description: "ONNX Split（opset 18，test_split_1d_uneven_split_opset18）中，input 展平后下标 3 处的值从 4 改为 5。输出端的独角戏，变动只落在一个位置。"
pubDate: 2026-07-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

分割边界决定哪一个输出接收到改动位置。

把输入 `input` 展平后，将索引 3 处的值从 `4` 改为 `5`。输出 `output_1` 的数值都在允许的误差范围内。输出 `output_2` 有 1 个位置的数值发生变化。输出 `output_3` 的数值都在允许的误差范围内。输出 `output_4` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float32` | `[7]` | `1, 2, 3, 4` |

模型显式指定的属性为 `{"num_outputs": 4}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_split_1d_uneven_split_opset18", 3)
```

## 输出结果

```text
input[flat 3]: 4 -> 5
output_1: [2] -> [2]
changed = 0
output_2: [2] -> [2]
changed = 1
first [1]: 4 -> 5
output_3: [2] -> [2]
changed = 0
output_4: [1] -> [1]
changed = 0
```

## 换一个输入位置

```python
probe("test_split_1d_uneven_split_opset18", 0)
```

```text
input[flat 0]: 1 -> 2
output_1: [2] -> [2]
changed = 1
first [0]: 1 -> 2
output_2: [2] -> [2]
changed = 0
output_3: [2] -> [2]
changed = 0
output_4: [1] -> [1]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_split_1d_uneven_split_opset18](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_split_1d_uneven_split_opset18)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Split：均分 分段 2 维](/zh/blog/ai-onnx-split-equal-parts-2d/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

每次都重新加载 `Split` 的原始输入。改 `input` 的展平索引 3（`4` 到 `5`），`output_1` 没有一项变化。改索引 0（`1` 到 `2`），变化的有 1 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

对照 [`test_split_equal_parts_1d_opset13`](/zh/blog/ai-onnx-split-equal-parts-1d-opset13/) 时，我会先核对 `axis`。本例省略了这一项，对照例中为 `0`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_split_1d_uneven_split_opset18` 中，若把索引 3 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
