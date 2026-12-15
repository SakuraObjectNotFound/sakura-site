---
title: "ONNX Transpose：轴排列示例 0"
description: "在 ONNX Transpose 的 test_transpose_all_permutations_0 样例里，data 展平后下标 12 处的值从 0.5680445 改为 1.568045，其余输入不动。谁跟着变了？逐项点名，输出里只有一个位置应声。"
pubDate: 2026-07-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

轴的排列决定改动元素的新坐标。

把输入 `data` 展平后，将索引 12 处的值从 `0.5680445` 改为 `1.568045`。输出 `transposed` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[2, 3, 4]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

模型显式指定的属性为 `{"perm": [0, 1, 2]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_transpose_all_permutations_0", 12)
```

## 输出结果

```text
data[flat 12]: 0.5680445 -> 1.568045
transposed: [2, 3, 4] -> [2, 3, 4]
changed = 1
first [1, 0, 0]: 0.5680445 -> 1.568045
```

## 换一个输入位置

```python
probe("test_transpose_all_permutations_0", 0)
```

```text
data[flat 0]: 0.5488135 -> 1.548814
transposed: [2, 3, 4] -> [2, 3, 4]
changed = 1
first [0, 0, 0]: 0.5488135 -> 1.548814
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_transpose_all_permutations_0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_transpose_all_permutations_0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Transpose：全部 排列 3](/zh/blog/ai-onnx-transpose-all-permutations-3/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

在 `Transpose` 的两次实验里，`changed` 都是 1。改输入索引 12，输出 `[1, 0, 0]` 从 `0.5680445` 变为 `1.568045`。改索引 0，变化移到了 `[0, 0, 0]`，从 `0.5488135` 变为 `1.548814`。只检查变化数量，坐标写错了也察觉不到。

对照 [`test_transpose_all_permutations_1`](/zh/blog/ai-onnx-transpose-all-permutations-1/) 时，我会先核对 `perm`。本例中这一项为 `[0, 1, 2]`，对照例中为 `[0, 2, 1]`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

给 `test_transpose_all_permutations_0` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 0, 0]` 和 `[0, 0, 0]`？
