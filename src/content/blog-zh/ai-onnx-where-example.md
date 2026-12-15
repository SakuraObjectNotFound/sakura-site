---
title: "ONNX Where：按条件选择分支的单点扰动"
description: "在 ONNX Where 的 test_where_example 样例里，condition 展平后下标 2 处的值从 True 改为 False，其余输入不动。只有一个位置的变化超过了容差。猜猜在哪儿？"
pubDate: 2026-10-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

条件在各个输出位置单独选择数据来源。

把输入 `condition` 展平后，将索引 2 处的值从 `True` 改为 `False`。输出 `z` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `condition` | `bool` | `[2, 2]` | `True, False, True, True` |
| `x` | `float32` | `[2, 2]` | `1, 2, 3, 4` |
| `y` | `float32` | `[2, 2]` | `9, 8, 7, 6` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_where_example", 2)
```

## 输出结果

```text
condition[flat 2]: True -> False
z: [2, 2] -> [2, 2]
changed = 1
first [1, 0]: 3 -> 7
```

## 换一个输入位置

```python
probe("test_where_example", 0)
```

```text
condition[flat 0]: True -> False
z: [2, 2] -> [2, 2]
changed = 1
first [0, 0]: 1 -> 9
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_where_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_where_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Where：长整型](/zh/blog/ai-onnx-where-long-example/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

在 `Where` 的两次实验里，`changed` 都是 1。改输入索引 2，输出 `[1, 0]` 从 `3` 变为 `7`。改索引 0，变化移到了 `[0, 0]`，从 `1` 变为 `9`。只检查变化数量，坐标写错了也察觉不到。

还有一组可以对照的输入。本例是 `bool [2, 2], float32 [2, 2], float32 [2, 2]`，[`test_where_long_example`](/zh/blog/ai-onnx-where-long-example/) 用的是 `bool [2, 2], int64 [2, 2], int64 [2, 2]`。两边都按展平索引改值，先把索引还原成坐标再比较。

## 思考

给 `test_where_example` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 0]` 和 `[0, 0]`？
