---
title: "ONNX Unique：沿指定轴去重并排序"
description: "先别急着逐项找不同，连形状都变了。ONNX Unique 的 test_unique_sorted_with_axis 里，X 展平后下标 4 处的值从 0 改为 1，输出 Y 的形状从 [2, 3] 变成 [3, 3]。"
pubDate: 2026-01-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

一个值可能改变分组数，也可能改变反向下标和计数。

把输入 `X` 展平后，将索引 4 处的值从 `0` 改为 `1`。输出 `Y` 的形状从 `[2, 3]` 变成 `[3, 3]`。输出 `indices` 的形状从 `[2]` 变成 `[3]`。输出 `inverse_indices` 有 2 个位置的数值发生变化。输出 `counts` 的形状从 `[2]` 变成 `[3]`。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[3, 3]` | `1, 0, 0, 1` |

模型显式指定的属性为 `{"axis": 0, "sorted": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_unique_sorted_with_axis", 4)
```

## 输出结果

```text
X[flat 4]: 0 -> 1
Y: [2, 3] -> [3, 3]
indices: [2] -> [3]
inverse_indices: [3] -> [3]
changed = 2
first [1]: 0 -> 1
counts: [2] -> [3]
```

## 换一个输入位置

```python
probe("test_unique_sorted_with_axis", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [2, 3] -> [3, 3]
indices: [2] -> [3]
inverse_indices: [3] -> [3]
changed = 2
first [0]: 0 -> 1
counts: [2] -> [3]
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_unique_sorted_with_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_unique_sorted_with_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

在 `Unique` 中分别改动 `X` 的展平索引 4 和 0，`inverse_indices` 各有 2 项变化，最先报告的坐标分别是 `[1]` 和 `[0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_unique_sorted_with_axis` 里，若只记录 `first`，能判断这两组各 2 个位置有多少处重叠吗？还需要保存哪些索引？
