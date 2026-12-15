---
title: "ONNX And：2 维"
description: "在 ONNX And 的 test_and2d 样例里，x 展平后下标 6 处的值从 True 改为 False，其余输入不动。输入换了个数，输出也恰好只换了一个。巧合吗？"
pubDate: 2026-01-23
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

另一侧为假时会遮住这一侧的变化。

把输入 `x` 展平后，将索引 6 处的值从 `True` 改为 `False`。输出 `and` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `bool` | `[3, 4]` | `True, True, True, True` |
| `y` | `bool` | `[3, 4]` | `True, True, True, True` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_and2d", 6)
```

## 输出结果

```text
x[flat 6]: True -> False
and: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: True -> False
```

## 换一个输入位置

```python
probe("test_and2d", 0)
```

```text
x[flat 0]: True -> False
and: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: True -> False
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_and2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_and2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX And：4 维与 3 维广播](/zh/blog/ai-onnx-and-bcast4v3d/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

在 `And` 的两次实验里，`changed` 都是 1。改输入索引 6，输出 `[1, 2]` 从 `True` 变为 `False`。改索引 0，变化移到了 `[0, 0]`，从 `True` 变为 `False`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_and2d` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2]` 和 `[0, 0]`？
