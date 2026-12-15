---
title: "ONNX Split：算子集 13 中的 2 维等长拆分"
description: "把两份输出叠起来，容差之外只亮一个点。ONNX Split（opset 13，test_split_equal_parts_2d_opset13）中，input 展平后下标 6 处的值从 7 改为 8。"
pubDate: 2026-09-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

分割边界决定哪一个输出接收到改动位置。

把输入 `input` 展平后，将索引 6 处的值从 `7` 改为 `8`。输出 `output_1` 有 1 个位置的数值发生变化。输出 `output_2` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float32` | `[2, 6]` | `1, 2, 3, 4` |

模型显式指定的属性为 `{"axis": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_split_equal_parts_2d_opset13", 6)
```

## 输出结果

```text
input[flat 6]: 7 -> 8
output_1: [2, 3] -> [2, 3]
changed = 1
first [1, 0]: 7 -> 8
output_2: [2, 3] -> [2, 3]
changed = 0
```

## 换一个输入位置

```python
probe("test_split_equal_parts_2d_opset13", 0)
```

```text
input[flat 0]: 1 -> 2
output_1: [2, 3] -> [2, 3]
changed = 1
first [0, 0]: 1 -> 2
output_2: [2, 3] -> [2, 3]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_split_equal_parts_2d_opset13](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_split_equal_parts_2d_opset13)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Split：1 维 不均分 拆分 算子集 18](/zh/blog/ai-onnx-split-1d-uneven-split-opset18/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

在 `Split` 的两次实验里，`changed` 都是 1。改输入索引 6，输出 `[1, 0]` 从 `7` 变为 `8`。改索引 0，变化移到了 `[0, 0]`，从 `1` 变为 `2`。只检查变化数量，坐标写错了也察觉不到。

对照 [`test_split_equal_parts_2d`](/zh/blog/ai-onnx-split-equal-parts-2d/) 时，我会先核对 `num_outputs`。本例省略了这一项，对照例中为 `2`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

给 `test_split_equal_parts_2d_opset13` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 0]` 和 `[0, 0]`？
