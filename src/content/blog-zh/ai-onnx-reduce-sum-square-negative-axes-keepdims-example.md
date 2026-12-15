---
title: "ONNX ReduceSumSquare：沿负轴归约并保留维度"
description: "输出端只留下一枚超过容差的脚印。在 ONNX ReduceSumSquare 的 test_reduce_sum_square_negative_axes_keepdims_example 样例里，data 展平后下标 6 处的值从 7 改为 8，其余输入不动。"
pubDate: 2026-07-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

平方会放大部分输入的变化，幅度取决于初值。

把输入 `data` 展平后，将索引 6 处的值从 `7` 改为 `8`。输出 `reduced` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[3, 2, 2]` | `1, 2, 3, 4` |
| `axes` | `int64` | `[1]` | `-2` |

模型显式指定的属性为 `{"keepdims": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_sum_square_negative_axes_keepdims_example", 6)
```

## 输出结果

```text
data[flat 6]: 7 -> 8
reduced: [3, 1, 2] -> [3, 1, 2]
changed = 1
first [1, 0, 0]: 74 -> 89
```

## 换一个输入位置

```python
probe("test_reduce_sum_square_negative_axes_keepdims_example", 0)
```

```text
data[flat 0]: 1 -> 2
reduced: [3, 1, 2] -> [3, 1, 2]
changed = 1
first [0, 0, 0]: 10 -> 13
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_reduce_sum_square_negative_axes_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_sum_square_negative_axes_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ReduceSumSquare：保留归约轴](/zh/blog/ai-onnx-reduce-sum-square-keepdims-example/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

在 `ReduceSumSquare` 的两次实验里，`changed` 都是 1。改输入索引 6，输出 `[1, 0, 0]` 从 `74` 变为 `89`。改索引 0，变化移到了 `[0, 0, 0]`，从 `10` 变为 `13`。只检查变化数量，坐标写错了也察觉不到。

我还会把 `test_reduce_sum_square_negative_axes_keepdims_example` 和 [`test_reduce_sum_square_keepdims_example`](/zh/blog/ai-onnx-reduce-sum-square-keepdims-example/) 的第一次运行并排看。若只留下输出形状和变化数量，能从记录里认出用的是哪一份输入吗？

## 思考

给 `test_reduce_sum_square_negative_axes_keepdims_example` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 0, 0]` 和 `[0, 0, 0]`？
