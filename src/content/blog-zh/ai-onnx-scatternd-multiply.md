---
title: "ONNX ScatterND：乘法"
description: "在 ONNX 18 号算子集中观察按多维坐标写入。固定 test_scatternd_multiply 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-04-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

散写可以替换选定切片的全部或部分元素。

把输入 `data` 展平后，将索引 32 处的值从 `8` 改为 `9`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[4, 4, 4]` | `1, 2, 3, 4` |
| `indices` | `int64` | `[2, 1]` | `0, 0` |
| `updates` | `float32` | `[2, 4, 4]` | `5, 5, 5, 5` |

模型显式指定的属性为 `{"reduction": "mul"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_scatternd_multiply", 32)
```

## 输出结果

```text
data[flat 32]: 8 -> 9
y: [4, 4, 4] -> [4, 4, 4]
changed = 1
first [2, 0, 0]: 8 -> 9
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_scatternd_multiply](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_scatternd_multiply)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ScatterND：加法](/zh/blog/ai-onnx-scatternd-add/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感
我会先在输出 `y` 的 `[2, 0, 0]` 设检查点。该位置从 `8` 变到 `9`，同一输出共有 1 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`y` 有 63 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
