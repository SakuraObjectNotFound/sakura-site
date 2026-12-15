---
title: "ONNX Unique：展平后按首次出现的顺序去重"
description: "在 ONNX Unique 的 test_unique_not_sorted_without_axis 样例里，X 展平后下标 3 处的值从 3 改为 4，其余输入不动。只动了一个数，输出却要画 5 个圈才能标完。"
pubDate: 2026-12-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个值可能改变分组数，也可能改变反向下标和计数。

把输入 `X` 展平后，将索引 3 处的值从 `3` 改为 `4`。输出 `Y` 有 2 个位置的数值发生变化。输出 `indices` 有 1 个位置的数值发生变化。输出 `inverse_indices` 有 2 个位置的数值发生变化。输出 `counts` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[6]` | `2, 1, 1, 3` |

模型显式指定的属性为 `{"sorted": 0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_unique_not_sorted_without_axis", 3)
```

## 输出结果

```text
X[flat 3]: 3 -> 4
Y: [4] -> [4]
changed = 2
first [2]: 3 -> 4
indices: [4] -> [4]
changed = 1
first [3]: 4 -> 5
inverse_indices: [6] -> [6]
changed = 2
first [4]: 3 -> 2
counts: [4] -> [4]
changed = 0
```

## 换一个输入位置

```python
probe("test_unique_not_sorted_without_axis", 0)
```

```text
X[flat 0]: 2 -> 3
Y: [4] -> [3]
indices: [4] -> [3]
inverse_indices: [6] -> [6]
changed = 3
first [3]: 2 -> 0
counts: [4] -> [3]
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_unique_not_sorted_without_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_unique_not_sorted_without_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Unique：排序 不含 轴](/zh/blog/ai-onnx-unique-sorted-without-axis/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

每次都重新加载 `Unique` 的原始输入。改 `X` 的展平索引 3（`3` 到 `4`），`inverse_indices` 有 2 项变化。改索引 0（`2` 到 `3`），变化的有 3 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_unique_not_sorted_without_axis` 中，若把索引 3 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
