---
title: "ONNX OneHot：不含 轴"
description: "ONNX OneHot（opset 11，test_onehot_without_axis）中，indices 展平后下标 1 处的值从 7 改为 8。一颗石子落下去，输出里数到了 2 处涟漪。"
pubDate: 2026-05-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

类别索引移动会同时关闭原位置并点亮新位置。

把输入 `indices` 展平后，将索引 1 处的值从 `7` 改为 `8`。输出 `y` 有 2 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `indices` | `int64` | `[3]` | `0, 7, 8` |
| `depth` | `float32` | `[]` | `12` |
| `values` | `int32` | `[2]` | `2, 5` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_onehot_without_axis", 1)
```

## 输出结果

```text
indices[flat 1]: 7 -> 8
y: [3, 12] -> [3, 12]
changed = 2
first [1, 7]: 5 -> 2
```

## 换一个输入位置

```python
probe("test_onehot_without_axis", 0)
```

```text
indices[flat 0]: 0 -> 1
y: [3, 12] -> [3, 12]
changed = 2
first [0, 0]: 5 -> 2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_onehot_without_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_onehot_without_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX OneHot：含 负轴](/zh/blog/ai-onnx-onehot-with-negative-axis/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

在 `OneHot` 中分别改动 `indices` 的展平索引 1 和 0，`y` 各有 2 项变化，最先报告的坐标分别是 `[1, 7]` 和 `[0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_onehot_without_axis` 里，若只记录 `first`，能判断这两组各 2 个位置有多少处重叠吗？还需要保存哪些索引？
