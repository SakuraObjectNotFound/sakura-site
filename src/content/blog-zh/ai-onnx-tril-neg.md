---
title: "ONNX Trilu：负值"
description: "输出端的独角戏，变动只落在一个位置。在 ONNX Trilu 的 test_tril_neg 样例里，x 展平后下标 10 处的值从 7 改为 8，其余输入不动。"
pubDate: 2026-05-05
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
| `k` | `int64` | `[]` | `-1` |

模型显式指定的属性为 `{"upper": 0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tril_neg", 10)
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
probe("test_tril_neg", 0)
```

```text
x[flat 0]: 5 -> 6
y: [4, 5] -> [4, 5]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_tril_neg](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tril_neg)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Trilu：输出 正值](/zh/blog/ai-onnx-tril-out-pos/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

每次都重新加载 `Trilu` 的原始输入。改 `x` 的展平索引 10（`7` 到 `8`），`y` 有 1 项变化。改索引 0（`5` 到 `6`），没有一项变化。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_tril_neg` 中，若把索引 10 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
