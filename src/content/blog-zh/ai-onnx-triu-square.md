---
title: "ONNX Trilu：提取方阵的上三角"
description: "在 ONNX Trilu 的 test_triu_square 样例里，x 展平后下标 9 处的值从 4 改为 5，其余输入不动。对照表上只需要一支笔、一个圈，输出就这一处变了。"
pubDate: 2026-03-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

位于三角选区外的元素可以变化而不出现在结果中。

把输入 `x` 展平后，将索引 9 处的值从 `4` 改为 `5`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `int64` | `[2, 3, 3]` | `5, 0, 3, 3` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_triu_square", 9)
```

## 输出结果

```text
x[flat 9]: 4 -> 5
y: [2, 3, 3] -> [2, 3, 3]
changed = 1
first [1, 0, 0]: 4 -> 5
```

## 换一个输入位置

```python
probe("test_triu_square", 0)
```

```text
x[flat 0]: 5 -> 6
y: [2, 3, 3] -> [2, 3, 3]
changed = 1
first [0, 0, 0]: 5 -> 6
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_triu_square](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_triu_square)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Trilu：平方](/zh/blog/ai-onnx-tril-square/)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

在 `Trilu` 的两次实验里，`changed` 都是 1。改输入索引 9，输出 `[1, 0, 0]` 从 `4` 变为 `5`。改索引 0，变化移到了 `[0, 0, 0]`，从 `5` 变为 `6`。只检查变化数量，坐标写错了也察觉不到。

对照 [`test_tril_square`](/zh/blog/ai-onnx-tril-square/) 时，我会先核对 `upper`。本例省略了这一项，对照例中为 `0`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

给 `test_triu_square` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 0, 0]` 和 `[0, 0, 0]`？
