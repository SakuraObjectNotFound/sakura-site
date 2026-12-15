---
title: "ONNX Flatten：axis = 0 时，索引 60 落在第几行？"
description: "数字重新排队，原来的座位号还认得吗？axis = 0 时，把 120 个值排成 1 行、120 列。先在纸上推算一个元素的新坐标，再用 ONNX 的测试数据验证。"
pubDate: 2026-12-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

轴之前没有维度，行数取 1。四个维度全部并到列上，列数为 2 × 3 × 4 × 5 = 120。

行列从 0 开始编号。把索引 60 除以每行的元素数，得到 `60 = 0 × 120 + 60`。商是行号，余数是列号，所以要找的位置是 `[0, 60]`。

把输入 `a` 展平后，将索引 60 处的值从 `0.1589696` 改为 `1.15897`。输出 `b` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `a` | `float32` | `[2, 3, 4, 5]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

模型显式指定的属性为 `{"axis": 0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_flatten_axis0", 60)
```

## 输出结果

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [1, 120] -> [1, 120]
changed = 1
first [0, 60]: 0.1589696 -> 1.15897
```

## 换一个输入位置

```python
probe("test_flatten_axis0", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [1, 120] -> [1, 120]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

## 资料与延伸阅读
- [ONNX Flatten · opset 23](https://onnx.ai/onnx/operators/onnx__Flatten.html#flatten-23)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_axis0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_axis0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Flatten：axis = 1 时，索引 60 落在第几行？](/zh/blog/ai-onnx-flatten-axis1/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

在 `Flatten` 的两次实验里，`changed` 都是 1。改输入索引 60，输出 `[0, 60]` 从 `0.1589696` 变为 `1.15897`。改索引 0，变化移到了 `[0, 0]`，从 `0.5488135` 变为 `1.548814`。只检查变化数量，坐标写错了也察觉不到。

对照 [`test_flatten_negative_axis4`](/zh/blog/ai-onnx-flatten-negative-axis4/) 时，我会先核对 `axis`。本例中这一项为 `0`，对照例中为 `-4`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

给 `test_flatten_axis0` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[0, 60]` 和 `[0, 0]`？
