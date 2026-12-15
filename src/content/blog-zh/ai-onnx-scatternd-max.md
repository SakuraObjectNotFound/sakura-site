---
title: "ONNX ScatterND：最大值"
description: "对照表上只需要一支笔、一个圈，输出就这一处变了。在 ONNX ScatterND 的 test_scatternd_max 样例里，data 展平后下标 32 处的值从 8 改为 9，其余输入不动。"
pubDate: 2026-05-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

散写可以替换选定切片的全部或部分元素。

把输入 `data` 展平后，将索引 32 处的值从 `8` 改为 `9`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[4, 4, 4]` | `1, 2, 3, 4` |
| `indices` | `int64` | `[2, 1]` | `0, 0` |
| `updates` | `float32` | `[2, 4, 4]` | `5, 5, 5, 5` |

模型显式指定的属性为 `{"reduction": "max"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_scatternd_max", 32)
```

## 输出结果

```text
data[flat 32]: 8 -> 9
y: [4, 4, 4] -> [4, 4, 4]
changed = 1
first [2, 0, 0]: 8 -> 9
```

## 换一个输入位置

```python
probe("test_scatternd_max", 0)
```

```text
data[flat 0]: 1 -> 2
y: [4, 4, 4] -> [4, 4, 4]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_scatternd_max](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_scatternd_max)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ScatterND：乘法](/zh/blog/ai-onnx-scatternd-multiply/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

每次都重新加载 `ScatterND` 的原始输入。改 `data` 的展平索引 32（`8` 到 `9`），`y` 有 1 项变化。改索引 0（`1` 到 `2`），没有一项变化。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

对照 [`test_scatternd_min`](/zh/blog/ai-onnx-scatternd-min/) 时，我会先核对 `reduction`。本例中这一项为 `"max"`，对照例中为 `"min"`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_scatternd_max` 中，若把索引 32 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
