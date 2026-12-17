---
title: "用 ONNX Flatten 保留批次，给分类头加一条隔离测试"
description: "用一对样本检查特征矩阵的行与原图是否一一对应。只改第二张图，验证第一行不变，再看转置怎样让形状正确的测试漏报。"
pubDate: 2026-08-09
firstPublished: 2026-12-12
updatedDate: "2026-12-17"
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

导出图给出 `[2, 60]`，每张图应该独占一行。形状检查能数清行，却回答不了第一行究竟装了谁的数据。试着只改第二张图的左上角。

这里 `axis=1` 留下第一维，后面的 `3 × 4 × 5` 个值构成一行。从零开始计数，第 60 号元素就是第二行的开头。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

模型显式指定的属性为 `{"axis": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_flatten_axis1", 60)
```

## 输出结果

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [2, 60] -> [2, 60]
changed = 1
first [1, 0]: 0.1589696 -> 1.15897
```

## 换一个输入位置

```python
probe("test_flatten_axis1", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [2, 60] -> [2, 60]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

## 构造一个形状检查会放过的错误

把通道挪到批次前，再强行重排成两行。标记 7 翻到了第一行第 20 列。若生产模型出现同样的串样本现象，应沿输入方向检查前一个转置节点和预处理布局。

```python
import numpy as np

x = np.zeros((2, 3, 4, 5))
x[1, 0, 0, 0] = 7
right = x.reshape(2, -1)
wrong = x.transpose(1, 0, 2, 3).reshape(2, -1)
assert right.shape == wrong.shape == (2, 60)
assert np.argwhere(right).tolist() == [[1, 0]]
assert np.argwhere(wrong).tolist() == [[0, 20]]
```

## 资料与延伸阅读
- [ONNX Flatten · opset 23](https://onnx.ai/onnx/operators/onnx__Flatten.html#flatten-23)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_axis1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_axis1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-08 教程归档](/zh/blog/month/2026-08/)
- [ONNX Flatten 合并批次和通道后，怎样还原异常值的位置](/zh/blog/ai-onnx-flatten-axis2/)

## 读后有感

一个非零像素就能让两个形状相同的矩阵给出相反的归属。调试时我会先保存标记的坐标，减少翻看整张特征表的时间。

## 思考

如果只交换每张图内部两个通道，这条隔离测试能发现吗？还需要在哪个通道加标记？
