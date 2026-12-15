---
title: "ONNX Gemm：alpha"
description: "只动了一个数，输出却要画 4 个圈才能标完。在 ONNX Gemm 的 test_gemm_alpha 样例里，a 展平后下标 7 处的值从 0.891773 改为 1.891773，其余输入不动。"
pubDate: 2026-11-03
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
| `a` | `float32` | `[3, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `b` | `float32` | `[5, 4]` | `0.0871293, 0.0202184, 0.8326198, 0.7781568` |
| `c` | `float32` | `[1, 4]` | `0, 0, 0, 0` |

模型显式指定的属性为 `{"alpha": 0.5}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gemm_alpha", 7)
```

## 输出结果

```text
a[flat 7]: 0.891773 -> 1.891773
y: [3, 4] -> [3, 4]
changed = 4
first [1, 0]: 1.170126 -> 1.560391
```

## 换一个输入位置

```python
probe("test_gemm_alpha", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
y: [3, 4] -> [3, 4]
changed = 4
first [0, 0]: 0.9916288 -> 1.035193
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gemm_alpha](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gemm_alpha)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Gemm：全部 属性](/zh/blog/ai-onnx-gemm-all-attributes/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

在 `Gemm` 中分别改动 `a` 的展平索引 7 和 0，`y` 各有 4 项变化，最先报告的坐标分别是 `[1, 0]` 和 `[0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

对照 [`test_gemm_beta`](/zh/blog/ai-onnx-gemm-beta/) 时，我会先核对 `alpha`。本例中这一项为 `0.5`，对照例省略了这一项。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_gemm_alpha` 里，若只记录 `first`，能判断这两组各 4 个位置有多少处重叠吗？还需要保存哪些索引？
