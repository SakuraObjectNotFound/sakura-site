---
title: "ONNX MatMul：3 维"
description: "只动了一个数，输出却要画 3 个圈才能标完。在 ONNX MatMul 的 test_matmul_3d 样例里，a 展平后下标 12 处的值从 1.230291 改为 2.230291，其余输入不动。"
pubDate: 2026-08-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

输入一行上的变化能够传到多个输出列。

把输入 `a` 展平后，将索引 12 处的值从 `1.230291` 改为 `2.230291`。输出 `c` 有 3 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4]` | `2.269755, -1.454366, 0.04575852, -0.1871839` |
| `b` | `float32` | `[2, 4, 3]` | `-1.613898, -0.2127403, -0.8954666, 0.3869025` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_matmul_3d", 12)
```

## 输出结果

```text
a[flat 12]: 1.230291 -> 2.230291
c: [2, 3, 3] -> [2, 3, 3]
changed = 3
first [1, 0, 0]: -2.287253 -> -2.959713
```

## 换一个输入位置

```python
probe("test_matmul_3d", 0)
```

```text
a[flat 0]: 2.269755 -> 3.269755
c: [2, 3, 3] -> [2, 3, 3]
changed = 3
first [0, 0, 0]: -4.283757 -> -5.897655
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_matmul_3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_matmul_3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX MatMul：4 维](/zh/blog/ai-onnx-matmul-4d/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

在 `MatMul` 中分别改动 `a` 的展平索引 12 和 0，`c` 各有 3 项变化，最先报告的坐标分别是 `[1, 0, 0]` 和 `[0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_matmul_3d` 里，若只记录 `first`，能判断这两组各 3 个位置有多少处重叠吗？还需要保存哪些索引？
