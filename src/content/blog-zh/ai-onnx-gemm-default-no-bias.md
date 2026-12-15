---
title: "ONNX Gemm：使用默认参数且省略偏置"
description: "一处小改动，在输出端收到了 3 份回信。ONNX Gemm（opset 13，test_gemm_default_no_bias）中，a 展平后下标 10 处的值从 0.791725 改为 1.791725。"
pubDate: 2026-12-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

改动一个值可以经由另一个矩阵影响一行或一列。

把输入 `a` 展平后，将索引 10 处的值从 `0.791725` 改为 `1.791725`。输出 `y` 有 3 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `a` | `float32` | `[2, 10]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `b` | `float32` | `[10, 3]` | `0.9786183, 0.7991586, 0.4614794, 0.7805292` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gemm_default_no_bias", 10)
```

## 输出结果

```text
a[flat 10]: 0.791725 -> 1.791725
y: [2, 3] -> [2, 3]
changed = 3
first [1, 0]: 2.753052 -> 3.73167
```

## 换一个输入位置

```python
probe("test_gemm_default_no_bias", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
y: [2, 3] -> [2, 3]
changed = 3
first [0, 0]: 3.494512 -> 4.473131
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gemm_default_no_bias](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gemm_default_no_bias)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Gemm：alpha](/zh/blog/ai-onnx-gemm-alpha/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

在 `Gemm` 中分别改动 `a` 的展平索引 10 和 0，`y` 各有 3 项变化，最先报告的坐标分别是 `[1, 0]` 和 `[0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_gemm_default_no_bias` 里，若只记录 `first`，能判断这两组各 3 个位置有多少处重叠吗？还需要保存哪些索引？
