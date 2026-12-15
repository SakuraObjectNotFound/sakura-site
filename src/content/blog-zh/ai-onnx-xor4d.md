---
title: "ONNX Xor：4 维"
description: "输出端的独角戏，变动只落在一个位置。ONNX Xor（opset 7，test_xor4d）中，x 展平后下标 180 处的值从 False 改为 True。"
pubDate: 2026-07-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

翻转一位后，应沿广播后的对应位置查找变化。

把输入 `x` 展平后，将索引 180 处的值从 `False` 改为 `True`。输出 `xor` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `bool` | `[3, 4, 5, 6]` | `True, True, False, True` |
| `y` | `bool` | `[3, 4, 5, 6]` | `False, False, False, False` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_xor4d", 180)
```

## 输出结果

```text
x[flat 180]: False -> True
xor: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 1
first [1, 2, 0, 0]: False -> True
```

## 换一个输入位置

```python
probe("test_xor4d", 0)
```

```text
x[flat 0]: True -> False
xor: [3, 4, 5, 6] -> [3, 4, 5, 6]
changed = 1
first [0, 0, 0, 0]: True -> False
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_xor4d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_xor4d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Xor：4 维与 4 维广播](/zh/blog/ai-onnx-xor-bcast4v4d/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

在 `Xor` 的两次实验里，`changed` 都是 1。改输入索引 180，输出 `[1, 2, 0, 0]` 从 `False` 变为 `True`。改索引 0，变化移到了 `[0, 0, 0, 0]`，从 `True` 变为 `False`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_xor4d` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2, 0, 0]` 和 `[0, 0, 0, 0]`？
