---
title: "ONNX And：3 维与 2 维广播"
description: "先猜变化会传多远。揭晓答案，输出只动了一处。在 ONNX And 的 test_and_bcast3v2d 样例里，x 展平后下标 30 处的值从 True 改为 False，其余输入不动。"
pubDate: 2026-07-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

另一侧为假时会遮住这一侧的变化。

把输入 `x` 展平后，将索引 30 处的值从 `True` 改为 `False`。输出 `and` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `bool` | `[3, 4, 5]` | `False, False, True, False` |
| `y` | `bool` | `[4, 5]` | `False, False, True, True` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_and_bcast3v2d", 30)
```

## 输出结果

```text
x[flat 30]: True -> False
and: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: True -> False
```

## 换一个输入位置

```python
probe("test_and_bcast3v2d", 0)
```

```text
x[flat 0]: False -> True
and: [3, 4, 5] -> [3, 4, 5]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_and_bcast3v2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_and_bcast3v2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX And：4 维](/zh/blog/ai-onnx-and4d/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

每次都重新加载 `And` 的原始输入。改 `x` 的展平索引 30（`True` 到 `False`），`and` 有 1 项变化。改索引 0（`False` 到 `True`），没有一项变化。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_and_bcast3v2d` 中，若把索引 30 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
