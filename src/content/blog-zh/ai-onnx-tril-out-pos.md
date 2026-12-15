---
title: "ONNX Trilu：输出 正值"
description: "只有一个位置的变化超过了容差。猜猜在哪儿？ONNX Trilu（opset 14，test_tril_out_pos）中，x 展平后下标 10 处的值从 7 改为 8。"
pubDate: 2026-04-22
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
| `k` | `int64` | `[]` | `6` |

模型显式指定的属性为 `{"upper": 0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tril_out_pos", 10)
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
probe("test_tril_out_pos", 0)
```

```text
x[flat 0]: 5 -> 6
y: [4, 5] -> [4, 5]
changed = 1
first [0, 0]: 5 -> 6
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_tril_out_pos](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tril_out_pos)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Trilu：上三角 平方](/zh/blog/ai-onnx-triu-square/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

在 `Trilu` 的两次实验里，`changed` 都是 1。改输入索引 10，输出 `[2, 0]` 从 `7` 变为 `8`。改索引 0，变化移到了 `[0, 0]`，从 `5` 变为 `6`。只检查变化数量，坐标写错了也察觉不到。

我还会把 `test_tril_out_pos` 和 [`test_tril_pos`](/zh/blog/ai-onnx-tril-pos/) 的第一次运行并排看。若只留下输出形状和变化数量，能从记录里认出用的是哪一份输入吗？

## 思考

给 `test_tril_out_pos` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[2, 0]` 和 `[0, 0]`？
