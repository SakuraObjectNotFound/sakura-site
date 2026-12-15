---
title: "ONNX Xor：3 维与 2 维广播"
description: "在 ONNX Xor 的 test_xor_bcast3v2d 样例里，x 展平后下标 30 处的值从 True 改为 False，其余输入不动。只有一个位置的变化超过了容差。猜猜在哪儿？"
pubDate: 2026-08-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

翻转一位后，应沿广播后的对应位置查找变化。

把输入 `x` 展平后，将索引 30 处的值从 `True` 改为 `False`。输出 `xor` 有 1 个位置的数值发生变化。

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

probe("test_xor_bcast3v2d", 30)
```

## 输出结果

```text
x[flat 30]: True -> False
xor: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: False -> True
```

## 换一个输入位置

```python
probe("test_xor_bcast3v2d", 0)
```

```text
x[flat 0]: False -> True
xor: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: False -> True
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_xor_bcast3v2d](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_xor_bcast3v2d)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Xor：4 维](/zh/blog/ai-onnx-xor4d/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

在 `Xor` 的两次实验里，`changed` 都是 1。改输入索引 30，输出 `[1, 2, 0]` 从 `False` 变为 `True`。改索引 0，变化移到了 `[0, 0, 0]`，从 `False` 变为 `True`。只检查变化数量，坐标写错了也察觉不到。

还有一组可以对照的输入。本例是 `bool [3, 4, 5], bool [4, 5]`，[`test_xor3d`](/zh/blog/ai-onnx-xor3d/) 用的是 `bool [3, 4, 5], bool [3, 4, 5]`。两边都按展平索引改值，先把索引还原成坐标再比较。

## 思考

给 `test_xor_bcast3v2d` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2, 0]` 和 `[0, 0, 0]`？
