---
title: "ONNX Shrink：soft"
description: "这回输出很沉得住气，没一个位置超出容差。在 ONNX Shrink 的 test_shrink_soft 样例里，x 展平后下标 2 处的值从 0 改为 1，其余输入不动。"
pubDate: 2026-08-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

落在阈值死区内的值改动后仍可能映射到相同输出。

把输入 `x` 展平后，将索引 2 处的值从 `0` 改为 `1`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[5]` | `-2, -1, 0, 1` |

模型显式指定的属性为 `{"bias": 1.5, "lambd": 1.5}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_shrink_soft", 2)
```

## 输出结果

```text
x[flat 2]: 0 -> 1
y: [5] -> [5]
changed = 0
```

## 换一个输入位置

```python
probe("test_shrink_soft", 0)
```

```text
x[flat 0]: -2 -> -1
y: [5] -> [5]
changed = 1
first [0]: -0.5 -> 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_shrink_soft](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_shrink_soft)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

每次都重新加载 `Shrink` 的原始输入。改 `x` 的展平索引 2（`0` 到 `1`），`y` 没有一项变化。改索引 0（`-2` 到 `-1`），变化的有 1 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

对照 [`test_shrink_hard`](/zh/blog/ai-onnx-shrink-hard/) 时，我会先核对 `bias`。本例中这一项为 `1.5`，对照例省略了这一项。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_shrink_soft` 中，若把索引 2 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
