---
title: "ONNX Tile：固定样本"
description: "输入端只改一笔，输出端的清单却有 4 行变化要记。ONNX Tile（opset 13，test_tile_precomputed）中，x 展平后下标 2 处的值从 2 改为 3。"
pubDate: 2026-09-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

重复次数决定改动的元素被复制到几个输出位置。

把输入 `x` 展平后，将索引 2 处的值从 `2` 改为 `3`。输出 `z` 有 4 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[2, 2]` | `0, 1, 2, 3` |
| `y` | `int64` | `[2]` | `2, 2` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tile_precomputed", 2)
```

## 输出结果

```text
x[flat 2]: 2 -> 3
z: [4, 4] -> [4, 4]
changed = 4
first [1, 0]: 2 -> 3
```

## 换一个输入位置

```python
probe("test_tile_precomputed", 0)
```

```text
x[flat 0]: 0 -> 1
z: [4, 4] -> [4, 4]
changed = 4
first [0, 0]: 0 -> 1
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_tile_precomputed](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tile_precomputed)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Tile：平铺复制的单点扰动](/zh/blog/ai-onnx-tile/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

在 `Tile` 中分别改动 `x` 的展平索引 2 和 0，`z` 各有 4 项变化，最先报告的坐标分别是 `[1, 0]` 和 `[0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_tile_precomputed` 里，若只记录 `first`，能判断这两组各 4 个位置有多少处重叠吗？还需要保存哪些索引？
