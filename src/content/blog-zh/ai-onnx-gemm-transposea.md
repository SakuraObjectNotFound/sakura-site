---
title: "ONNX Gemm：转置 A"
description: "找不同有点费眼睛，这一轮输出共变了 4 处。在 ONNX Gemm 的 test_gemm_transposeA 样例里，a 展平后下标 9 处的值从 0.3834415 改为 1.383441，其余输入不动。"
pubDate: 2026-03-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

改动一个值可以经由另一个矩阵影响一行或一列。

把输入 `a` 展平后，将索引 9 处的值从 `0.3834415` 改为 `1.383441`。输出 `y` 有 4 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `a` | `float32` | `[6, 3]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `b` | `float32` | `[6, 4]` | `0.7781568, 0.8700122, 0.9786183, 0.7991586` |
| `c` | `float32` | `[1, 4]` | `0, 0, 0, 0` |

模型显式指定的属性为 `{"transA": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gemm_transposeA", 9)
```

## 输出结果

```text
a[flat 9]: 0.3834415 -> 1.383441
y: [3, 4] -> [3, 4]
changed = 4
first [0, 0]: 0.9355881 -> 1.200143
```

## 换一个输入位置

```python
probe("test_gemm_transposeA", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
y: [3, 4] -> [3, 4]
changed = 4
first [0, 0]: 0.9355881 -> 1.713745
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gemm_transposeA](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gemm_transposeA)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Gemm：beta](/zh/blog/ai-onnx-gemm-beta/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

在 `Gemm` 中分别改动 `a` 的展平索引 9 和 0，`y` 各有 4 项变化，最先报告的坐标分别是 `[0, 0]` 和 `[0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_gemm_transposeA` 里，若只记录 `first`，能判断这两组各 4 个位置有多少处重叠吗？还需要保存哪些索引？
