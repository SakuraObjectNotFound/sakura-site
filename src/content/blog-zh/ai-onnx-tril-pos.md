---
title: "ONNX Trilu：正值"
description: "对照表上只需要一支笔、一个圈，输出就这一处变了。ONNX Trilu（opset 14，test_tril_pos）中，x 展平后下标 10 处的值从 7 改为 8。"
pubDate: 2026-06-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

位于三角选区外的元素可以变化而不出现在结果中。

把输入 `x` 展平后，将索引 10 处的值从 `7` 改为 `8`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `int64` | `[4, 5]` | `5, 0, 3, 3` |
| `k` | `int64` | `[]` | `2` |

模型显式指定的属性为 `{"upper": 0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tril_pos", 10)
```

## 输出结果

```text
x[flat 10]: 7 -> 8
y: [4, 5] -> [4, 5]
changed = 1
first [2, 0]: 7 -> 8
```

## 换一个输入位置

```python
probe("test_tril_pos", 0)
```

```text
x[flat 0]: 5 -> 6
y: [4, 5] -> [4, 5]
changed = 1
first [0, 0]: 5 -> 6
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_tril_pos](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tril_pos)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Trilu：负值](/zh/blog/ai-onnx-tril-neg/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

在 `Trilu` 的两次实验里，`changed` 都是 1。改输入索引 10，输出 `[2, 0]` 从 `7` 变为 `8`。改索引 0，变化移到了 `[0, 0]`，从 `5` 变为 `6`。只检查变化数量，坐标写错了也察觉不到。

还有一组可以对照的输入。本例是 `int64 [4, 5], int64 []`，[`test_tril`](/zh/blog/ai-onnx-tril/) 用的是 `int64 [4, 5]`。两边都按展平索引改值，先把索引还原成坐标再比较。

## 思考

给 `test_tril_pos` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[2, 0]` 和 `[0, 0]`？
