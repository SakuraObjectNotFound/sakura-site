---
title: "ONNX Or：3 维"
description: "ONNX Or（opset 7，test_or3d）中，x 展平后下标 30 处的值从 False 改为 True。在输出里玩找不同，这局只需圈一处。"
pubDate: 2026-02-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

未修改的一侧为真时，翻转另一侧可能看不到输出变化。

把输入 `x` 展平后，将索引 30 处的值从 `False` 改为 `True`。输出 `or` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `bool` | `[3, 4, 5]` | `True, False, True, False` |
| `y` | `bool` | `[3, 4, 5]` | `True, True, True, False` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_or3d", 30)
```

## 输出结果

```text
x[flat 30]: False -> True
or: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: False -> True
```

## 换一个输入位置

```python
probe("test_or3d", 0)
```

```text
x[flat 0]: True -> False
or: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_or3d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_or3d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

每次都重新加载 `Or` 的原始输入。改 `x` 的展平索引 30（`False` 到 `True`），`or` 有 1 项变化。改索引 0（`True` 到 `False`），没有一项变化。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_or3d` 中，若把索引 30 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
