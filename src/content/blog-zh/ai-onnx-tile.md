---
title: "ONNX Tile：平铺复制的单点扰动"
description: "找不同有点费眼睛，这一轮输出共变了 336 处。ONNX Tile（opset 13，test_tile）中，x 展平后下标 60 处的值从 0.1589696 改为 1.15897。"
pubDate: 2026-01-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

重复次数决定改动的元素被复制到几个输出位置。

把输入 `x` 展平后，将索引 60 处的值从 `0.1589696` 改为 `1.15897`。输出 `z` 有 336 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `y` | `int64` | `[4]` | `7, 6, 4, 2` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tile", 60)
```

## 输出结果

```text
x[flat 60]: 0.1589696 -> 1.15897
z: [14, 18, 16, 10] -> [14, 18, 16, 10]
changed = 336
first [1, 0, 0, 0]: 0.1589696 -> 1.15897
```

## 换一个输入位置

```python
probe("test_tile", 0)
```

```text
x[flat 0]: 0.5488135 -> 1.548814
z: [14, 18, 16, 10] -> [14, 18, 16, 10]
changed = 336
first [0, 0, 0, 0]: 0.5488135 -> 1.548814
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_tile](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tile)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

在 `Tile` 中分别改动 `x` 的展平索引 60 和 0，`z` 各有 336 项变化，最先报告的坐标分别是 `[1, 0, 0, 0]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_tile` 里，若只记录 `first`，能判断这两组各 336 个位置有多少处重叠吗？还需要保存哪些索引？
