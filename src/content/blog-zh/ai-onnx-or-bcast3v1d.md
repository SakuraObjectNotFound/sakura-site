---
title: "ONNX Or：3 维与 1 维广播"
description: "输出端的独角戏，变动只落在一个位置。在 ONNX Or 的 test_or_bcast3v1d 样例里，x 展平后下标 30 处的值从 True 改为 False，其余输入不动。"
pubDate: 2026-09-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

未修改的一侧为真时，翻转另一侧可能看不到输出变化。

把输入 `x` 展平后，将索引 30 处的值从 `True` 改为 `False`。输出 `or` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `bool` | `[3, 4, 5]` | `True, True, True, True` |
| `y` | `bool` | `[5]` | `False, False, False, False` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_or_bcast3v1d", 30)
```

## 输出结果

```text
x[flat 30]: True -> False
or: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: True -> False
```

## 换一个输入位置

```python
probe("test_or_bcast3v1d", 0)
```

```text
x[flat 0]: True -> False
or: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: True -> False
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_or_bcast3v1d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_or_bcast3v1d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Or：2 维](/zh/blog/ai-onnx-or2d/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

在 `Or` 的两次实验里，`changed` 都是 1。改输入索引 30，输出 `[1, 2, 0]` 从 `True` 变为 `False`。改索引 0，变化移到了 `[0, 0, 0]`，从 `True` 变为 `False`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_or_bcast3v1d` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2, 0]` 和 `[0, 0, 0]`？
