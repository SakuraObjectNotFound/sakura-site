---
title: "ONNX ReduceSumSquare：默认参数 轴组 保留归约轴"
description: "在 ONNX 18 号算子集中观察沿轴求平方和。固定 test_reduce_sum_square_default_axes_keepdims_example 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-09-13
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
| `axes` | `int64` | `[0]` | `[]` |

模型显式指定的属性为 `{"keepdims": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_sum_square_default_axes_keepdims_example", 6)
```

## 输出结果

```text
data[flat 6]: 7 -> 8
reduced: [1, 1, 1] -> [1, 1, 1]
changed = 1
first [0, 0, 0]: 650 -> 665
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_reduce_sum_square_default_axes_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_sum_square_default_axes_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ReduceSumSquare：负轴 保留归约轴](/zh/blog/ai-onnx-reduce-sum-square-negative-axes-keepdims-example/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感
我会先在输出 `reduced` 的 `[0, 0, 0]` 设检查点。该位置从 `650` 变到 `665`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
这次 `reduced` 的全部 1 个值都变了。换一个输入值后，这个结论还成立吗？试着找出一个反例。
