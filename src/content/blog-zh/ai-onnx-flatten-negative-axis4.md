---
title: "ONNX Flatten 的负轴怎样换算，为什么 -4 有时等于 0"
description: "四维输入里 -4 与 0 等价。加一层时间维后再跑一次，检查负轴的相对位置，并用非法输入验证轴范围。"
pubDate: 2026-08-07
firstPublished: 2026-12-12
updatedDate: "2026-12-17"
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

预处理多加了一个时间维，原本等价的两份模型突然输出不同的行数。配置里一份写 `-4`，一份写 `0`，导出前的测试用的是四维数据。

按输入的维数 `r` 换算，负轴的切分点为 `r + axis`。四维时切在最左侧，原始试验中索引 60 仍在第零行。五维时切在第一维之后，结果取决于新维度的长度。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

模型显式指定的属性为 `{"axis": -4}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_flatten_negative_axis4", 60)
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
probe("test_flatten_negative_axis4", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [1, 120] -> [1, 120]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

## 给换算函数加上端点检查

Flatten 允许切在最后一维之后。用 `axis % rank` 归一化会把右端点 4 变成左端点 0，恰好把列向量变成行向量。下面的函数还会拒绝四维输入的 `-5`，可在导出时及早发现错误。

```python
from math import prod

def matrix(shape, axis):
    rank = len(shape)
    if not -rank <= axis <= rank:
        raise ValueError(axis)
    cut = rank + axis if axis < 0 else axis
    return prod(shape[:cut]), prod(shape[cut:])

assert matrix((2, 3, 4, 5), -4) == (1, 120)
assert matrix((7, 2, 3, 4, 5), -4) == (7, 120)
assert matrix((7, 2, 3, 4, 5), 0) == (1, 840)
assert matrix((2, 3, 4, 5), 4) == (120, 1)
```

## 资料与延伸阅读
- [ONNX Flatten · opset 23](https://onnx.ai/onnx/operators/onnx__Flatten.html#flatten-23)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_negative_axis4](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_negative_axis4)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-08 教程归档](/zh/blog/month/2026-08/)
- [ONNX Flatten 省略 axis 时，为什么输出是 5 × 24？](/zh/blog/ai-onnx-flatten-default-axis/)

## 读后有感

我会先问清模型允许几种输入维数，再决定是否把负轴改写成常量。仅凭四维样本，两种写法看起来完全一样。

## 思考

如果只在最前面增加长度为 1 的时间维，为什么前两个切分点又可能看起来等价？
