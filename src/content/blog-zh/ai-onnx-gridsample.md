---
title: "ONNX GridSample：网格采样的单点扰动"
description: "谁说一人只能带一位朋友？输出端有 6 处变化。ONNX GridSample（opset 22，test_gridsample）中，X 展平后下标 8 处的值从 8 改为 9。"
pubDate: 2026-02-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

插值和越界处理决定每个输出使用哪些来源像素。

把输入 `X` 展平后，将索引 8 处的值从 `8` 改为 `9`。输出 `Y` 有 6 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 4, 4]` | `0, 1, 2, 3` |
| `Grid` | `float32` | `[1, 6, 6, 2]` | `-1, -1, -0.6, -1` |

模型显式指定的属性为 `{"align_corners": 0, "mode": "linear", "padding_mode": "zeros"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gridsample", 8)
```

## 输出结果

```text
X[flat 8]: 8 -> 9
Y: [1, 1, 6, 6] -> [1, 1, 6, 6]
changed = 6
first [0, 0, 2, 0]: 2.2 -> 2.25
```

## 换一个输入位置

```python
probe("test_gridsample", 0)
```

```text
X[flat 0]: 0 -> 1
Y: [1, 1, 6, 6] -> [1, 1, 6, 6]
changed = 4
first [0, 0, 0, 0]: 0 -> 0.25
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gridsample](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gridsample)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

每次都重新加载 `GridSample` 的原始输入。改 `X` 的展平索引 8（`8` 到 `9`），`Y` 有 6 项变化。改索引 0（`0` 到 `1`），变化的有 4 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_gridsample` 中，若把索引 8 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
