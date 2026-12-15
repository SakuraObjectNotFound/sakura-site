---
title: "ONNX MatMul：2 维"
description: "ONNX MatMul（opset 13，test_matmul_2d）中，a 展平后下标 6 处的值从 0.9500884 改为 1.950089。这次有连锁反应，3 个输出位置的差异越过了容差。"
pubDate: 2026-11-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

输入一行上的变化能够传到多个输出列。

把输入 `a` 展平后，将索引 6 处的值从 `0.9500884` 改为 `1.950089`。输出 `c` 有 3 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `a` | `float32` | `[3, 4]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `b` | `float32` | `[4, 3]` | `0.7610377, 0.121675, 0.4438632, 0.3336743` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_matmul_2d", 6)
```

## 输出结果

```text
a[flat 6]: 0.9500884 -> 1.950089
c: [3, 3] -> [3, 3]
changed = 3
first [1, 0]: 1.293702 -> 1.606769
```

## 换一个输入位置

```python
probe("test_matmul_2d", 0)
```

```text
a[flat 0]: 1.764052 -> 2.764052
c: [3, 3] -> [3, 3]
changed = 3
first [0, 0]: 3.247133 -> 4.008171
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_matmul_2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_matmul_2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX MatMul：3 维](/zh/blog/ai-onnx-matmul-3d/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

在 `MatMul` 中分别改动 `a` 的展平索引 6 和 0，`c` 各有 3 项变化，最先报告的坐标分别是 `[1, 0]` 和 `[0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_matmul_2d` 里，若只记录 `first`，能判断这两组各 3 个位置有多少处重叠吗？还需要保存哪些索引？
