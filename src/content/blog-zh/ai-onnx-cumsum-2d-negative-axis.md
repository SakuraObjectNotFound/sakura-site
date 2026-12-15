---
title: "ONNX CumSum：2 维 负轴"
description: "在 ONNX CumSum 的 test_cumsum_2d_negative_axis 样例里，x 展平后下标 3 处的值从 4 改为 5，其余输入不动。谁说一人只能带一位朋友？输出端有 3 处变化。"
pubDate: 2026-05-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

轴和方向决定后续哪些位置继承本次改动。

把输入 `x` 展平后，将索引 3 处的值从 `4` 改为 `5`。输出 `y` 有 3 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float64` | `[2, 3]` | `1, 2, 3, 4` |
| `axis` | `int32` | `[]` | `-1` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_cumsum_2d_negative_axis", 3)
```

## 输出结果

```text
x[flat 3]: 4 -> 5
y: [2, 3] -> [2, 3]
changed = 3
first [1, 0]: 4 -> 5
```

## 换一个输入位置

```python
probe("test_cumsum_2d_negative_axis", 0)
```

```text
x[flat 0]: 1 -> 2
y: [2, 3] -> [2, 3]
changed = 3
first [0, 0]: 1 -> 2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_cumsum_2d_negative_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_cumsum_2d_negative_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX CumSum：2 维 轴 0](/zh/blog/ai-onnx-cumsum-2d-axis-0/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

在 `CumSum` 中分别改动 `x` 的展平索引 3 和 0，`y` 各有 3 项变化，最先报告的坐标分别是 `[1, 0]` 和 `[0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

我还会把 `test_cumsum_2d_negative_axis` 和 [`test_cumsum_2d_axis_1`](/zh/blog/ai-onnx-cumsum-2d-axis-1/) 的第一次运行并排看。若只留下输出形状和变化数量，能从记录里认出用的是哪一份输入吗？

## 思考

在 `test_cumsum_2d_negative_axis` 里，若只记录 `first`，能判断这两组各 3 个位置有多少处重叠吗？还需要保存哪些索引？
