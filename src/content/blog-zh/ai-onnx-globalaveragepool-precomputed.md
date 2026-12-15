---
title: "ONNX GlobalAveragePool：固定样本"
description: "把两份输出叠起来，容差之外只亮一个点。ONNX GlobalAveragePool（opset 22，test_globalaveragepool_precomputed）中，x 展平后下标 4 处的值从 5 改为 6。"
pubDate: 2026-09-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

单点变化会分摊到同一通道的多个空间位置上。

把输入 `x` 展平后，将索引 4 处的值从 `5` 改为 `6`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 1, 3, 3]` | `1, 2, 3, 4` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_globalaveragepool_precomputed", 4)
```

## 输出结果

```text
x[flat 4]: 5 -> 6
y: [1, 1, 1, 1] -> [1, 1, 1, 1]
changed = 1
first [0, 0, 0, 0]: 5 -> 5.111111
```

## 换一个输入位置

```python
probe("test_globalaveragepool_precomputed", 0)
```

```text
x[flat 0]: 1 -> 2
y: [1, 1, 1, 1] -> [1, 1, 1, 1]
changed = 1
first [0, 0, 0, 0]: 5 -> 5.111111
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_globalaveragepool_precomputed](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_globalaveragepool_precomputed)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX GlobalAveragePool：全局平均池化的单点扰动](/zh/blog/ai-onnx-globalaveragepool/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

分别改动展平索引 4 和 0，两次变化都出现在 `y` 的 `[0, 0, 0, 0]`。这个位置从原来的 `5` 分别变成 `5.111111` 和 `5.111111`。一个输出位置可以对多处输入作出反应。

## 思考

在 `test_globalaveragepool_precomputed` 里同时改动这两个位置，`[0, 0, 0, 0]` 的变化量能从两次单独实验相加得到吗？
