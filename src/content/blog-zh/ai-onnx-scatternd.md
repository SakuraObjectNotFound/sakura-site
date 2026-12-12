---
title: "ONNX ScatterND：按多维坐标写入的单点扰动"
description: "在 ONNX 18 号算子集中观察按多维坐标写入。固定 test_scatternd 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-09-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

散写可以替换选定切片的全部或部分元素。

把输入 `data` 展平后，将索引 32 处的值从 `8` 改为 `9`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[4, 4, 4]` | `1, 2, 3, 4` |
| `indices` | `int64` | `[2, 1]` | `0, 2` |
| `updates` | `float32` | `[2, 4, 4]` | `5, 5, 5, 5` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_scatternd", 32)
```

## 输出结果

```text
data[flat 32]: 8 -> 9
y: [4, 4, 4] -> [4, 4, 4]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_scatternd](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_scatternd)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ScatterND：最小值](/zh/blog/ai-onnx-scatternd-min/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感
输入 `data` 的改动在输出 `y` 上没有产生超过容差的差异。我会再换一个位置或跨过一个取值边界，检验这个现象能否重现。

## 思考
这次 `y` 的 64 个值都没有超出容差。怎样用一个新的输入，区分舍入误差和算子本身屏蔽了这次变化？
