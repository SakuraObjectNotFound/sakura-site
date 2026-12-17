---
title: "ONNX Flatten 的行数为何变成 24，逐行求和算到了什么"
description: "把一张特征图的每条扫描线变成一行，检查下游按行求和的含义。用 0 到 119 的整数把分组错误变成可手算的差值。"
pubDate: 2026-07-25
firstPublished: 2026-12-12
updatedDate: "2026-12-17"
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

同一批特征，按行求和后本来预期每个通道出一个数，实际却拿到 24 个。先看求和前矩阵的列数。只有五列，刚好是图像宽度。

`axis=3` 把 `2 × 3 × 4` 个扫描行逐行排开。偏移量 60 在第 12 行开头。用下面这组连续整数就能算出这一行会贡献多少。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

模型显式指定的属性为 `{"axis": 3}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_flatten_axis3", 60)
```

## 输出结果

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [24, 5] -> [24, 5]
changed = 1
first [12, 0]: 0.1589696 -> 1.15897
```

## 换一个输入位置

```python
probe("test_flatten_axis3", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [24, 5] -> [24, 5]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

## 用四条扫描线核对通道总和

第 12 到 15 行合起来才覆盖第二张图的第一个通道。要直接拿到六个通道总和，可以保留原张量并沿高宽两个维度求和。两种方案都保留总和，却给下游不同数量的结果。

```python
import numpy as np

x = np.arange(120).reshape(2, 3, 4, 5)
lines = x.reshape(24, 5).sum(axis=1)
channels = x.sum(axis=(2, 3))
assert lines[12] == sum(range(60, 65)) == 310
assert lines[12:16].sum() == channels[1, 0] == 1390
```

## 资料与延伸阅读
- [ONNX Flatten · opset 23](https://onnx.ai/onnx/operators/onnx__Flatten.html#flatten-23)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_axis3](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_axis3)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-07 教程归档](/zh/blog/month/2026-07/)
- [ONNX Flatten 省略 axis 时，为什么输出是 5 × 24？](/zh/blog/ai-onnx-flatten-default-axis/)

## 读后有感

总和完全正确时，分组仍可能错。我现在更愿意在测试里写出其中一组到底由哪些输入组成。

## 思考

如果把求和换成求最大值，怎样在不改变通道最大值的前提下改变某一行的最大值？
