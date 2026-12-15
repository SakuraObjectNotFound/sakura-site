---
title: "ONNX Gemm：beta"
description: "在 ONNX Gemm 的 test_gemm_beta 样例里，a 展平后下标 7 处的值从 0.891773 改为 1.891773，其余输入不动。只动了一个数，输出却要画 4 个圈才能标完。"
pubDate: 2026-02-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

改动一个值可以经由另一个矩阵影响一行或一列。

把输入 `a` 展平后，将索引 7 处的值从 `0.891773` 改为 `1.891773`。输出 `y` 有 4 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `a` | `float32` | `[2, 7]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `b` | `float32` | `[7, 4]` | `0.07103606, 0.0871293, 0.0202184, 0.8326198` |
| `c` | `float32` | `[1, 4]` | `0.6976312, 0.06022547, 0.6667667, 0.6706378` |

模型显式指定的属性为 `{"beta": 0.5}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gemm_beta", 7)
```

## 输出结果

```text
a[flat 7]: 0.891773 -> 1.891773
y: [2, 4] -> [2, 4]
changed = 4
first [1, 0]: 2.476617 -> 2.547653
```

## 换一个输入位置

```python
probe("test_gemm_beta", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
y: [2, 4] -> [2, 4]
changed = 4
first [0, 0]: 1.837793 -> 1.908829
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gemm_beta](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gemm_beta)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

在 `Gemm` 中分别改动 `a` 的展平索引 7 和 0，`y` 各有 4 项变化，最先报告的坐标分别是 `[1, 0]` 和 `[0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

对照 [`test_gemm_alpha`](/zh/blog/ai-onnx-gemm-alpha/) 时，我会先核对 `alpha`。本例省略了这一项，对照例中为 `0.5`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_gemm_beta` 里，若只记录 `first`，能判断这两组各 4 个位置有多少处重叠吗？还需要保存哪些索引？
