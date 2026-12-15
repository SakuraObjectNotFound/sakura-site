---
title: "ONNX Unique：沿指定轴对三维张量去重并排序"
description: "对照表上只需要一支笔、一个圈，输出就这一处变了。在 ONNX Unique 的 test_unique_sorted_with_axis_3d 样例里，X 展平后下标 8 处的值从 1 改为 2，其余输入不动。"
pubDate: 2026-02-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个值可能改变分组数，也可能改变反向下标和计数。

把输入 `X` 展平后，将索引 8 处的值从 `1` 改为 `2`。输出 `Y` 有 1 个位置的数值发生变化。输出 `indices` 的数值都在允许的误差范围内。输出 `inverse_indices` 的数值都在允许的误差范围内。输出 `counts` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[2, 4, 2]` | `1, 1, 0, 1` |

模型显式指定的属性为 `{"axis": 1, "sorted": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_unique_sorted_with_axis_3d", 8)
```

## 输出结果

```text
X[flat 8]: 1 -> 2
Y: [2, 3, 2] -> [2, 3, 2]
changed = 1
first [1, 1, 0]: 1 -> 2
indices: [3] -> [3]
changed = 0
inverse_indices: [4] -> [4]
changed = 0
counts: [3] -> [3]
changed = 0
```

## 换一个输入位置

```python
probe("test_unique_sorted_with_axis_3d", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [2, 3, 2] -> [2, 3, 2]
changed = 1
first [0, 1, 0]: 1 -> 2
indices: [3] -> [3]
changed = 0
inverse_indices: [4] -> [4]
changed = 0
counts: [3] -> [3]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_unique_sorted_with_axis_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_unique_sorted_with_axis_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Unique：排序 含 轴](/zh/blog/ai-onnx-unique-sorted-with-axis/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

在 `Unique` 的两次实验里，`changed` 都是 1。改输入索引 8，输出 `[1, 1, 0]` 从 `1` 变为 `2`。改索引 0，变化移到了 `[0, 1, 0]`，从 `1` 变为 `2`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_unique_sorted_with_axis_3d` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 1, 0]` 和 `[0, 1, 0]`？
