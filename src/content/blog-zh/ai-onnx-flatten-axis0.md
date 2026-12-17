---
title: "ONNX Flatten 把两张图合成了一行，怎么查批次丢失？"
description: "输入有两张图，输出却只有一行。给两张图填上不同的标记值，检查 axis=0 在哪里合并了样本，复现只测单张图发现不了的错误。"
pubDate: 2026-12-06
firstPublished: 2026-12-12
updatedDate: "2026-12-17"
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

两张图一起推理，分类头只收到一行特征。要查清第一张图的末尾和第二张图的开头去了哪里，我会先给每张图填一个容易认的数。

对形状 `[2, 3, 4, 5]`，每张图占 60 个位置。`axis=0` 左侧没有维度，空乘积为 1，于是 120 个值都进了同一行。看下面的原始样本，第二张图的第一个值落在 `[0, 60]`。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

模型显式指定的属性为 `{"axis": 0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_flatten_axis0", 60)
```

## 输出结果

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [1, 120] -> [1, 120]
changed = 1
first [0, 60]: 0.1589696 -> 1.15897
```

## 换一个输入位置

```python
probe("test_flatten_axis0", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [1, 120] -> [1, 120]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

## 用两种填充值检查样本边界

这段 NumPy 对照把两张图分别填成 11 和 22。同一行相邻两列出现不同标记，说明后面的逐行分类器会把两张图当成同一条输入。改用 `axis=1` 后，两个标记分别出现在两行开头。

```python
import numpy as np

batch = np.repeat([11, 22], 60).reshape(2, 3, 4, 5)
flat = batch.reshape(1, -1)
assert flat[0, 59:61].tolist() == [11, 22]
assert batch.reshape(2, -1)[:, 0].tolist() == [11, 22]
```

## 资料与延伸阅读
- [ONNX Flatten · opset 23](https://onnx.ai/onnx/operators/onnx__Flatten.html#flatten-23)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_axis0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_axis0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-12 教程归档](/zh/blog/month/2026-12/)
- [用 ONNX Flatten 保留批次，给分类头加一条隔离测试](/zh/blog/ai-onnx-flatten-axis1/)

## 读后有感

只有一张图时，两种设置都给出一行。把第二张图放进测试，错误就能直接从形状读出来。

## 思考

如果第二张图全是零，怎样区分它被合进了第一行，还是在预处理时被丢掉了？
