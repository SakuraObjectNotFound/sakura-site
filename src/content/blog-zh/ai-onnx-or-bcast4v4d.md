---
title: "ONNX Or：4 维与 4 维广播"
description: "输入只动一格，输出却有 8 处跟着起身。ONNX Or（opset 7，test_or_bcast4v4d）中，x 展平后下标 12 处的值从 False 改为 True。"
pubDate: 2026-09-26
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

未修改的一侧为真时，翻转另一侧可能看不到输出变化。

把输入 `x` 展平后，将索引 12 处的值从 `False` 改为 `True`。输出 `or` 有 8 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `bool` | `[1, 4, 1, 6]` | `False, True, False, True` |
| `y` | `bool` | `[3, 1, 5, 6]` | `False, True, True, True` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_or_bcast4v4d", 12)
```

## 输出结果

```text
x[flat 12]: False -> True
or: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 8
first [0, 2, 0, 0]: False -> True
```

## 换一个输入位置

```python
probe("test_or_bcast4v4d", 0)
```

```text
x[flat 0]: False -> True
or: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 8
first [0, 0, 0, 0]: False -> True
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_or_bcast4v4d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_or_bcast4v4d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Or：4 维与 2 维广播](/zh/blog/ai-onnx-or-bcast4v2d/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

在 `Or` 中分别改动 `x` 的展平索引 12 和 0，`or` 各有 8 项变化，最先报告的坐标分别是 `[0, 2, 0, 0]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_or_bcast4v4d` 里，若只记录 `first`，能判断这两组各 8 个位置有多少处重叠吗？还需要保存哪些索引？
