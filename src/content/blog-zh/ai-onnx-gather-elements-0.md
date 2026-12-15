---
title: "ONNX GatherElements：0"
description: "只有一个位置的变化超过了容差。猜猜在哪儿？ONNX GatherElements（opset 13，test_gather_elements_0）中，data 展平后下标 2 处的值从 3 改为 4。"
pubDate: 2026-01-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

每个输出沿索引张量和选定轴组成的坐标取值。

把输入 `data` 展平后，将索引 2 处的值从 `3` 改为 `4`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[2, 2]` | `1, 2, 3, 4` |
| `indices` | `int64` | `[2, 2]` | `0, 0, 1, 0` |

模型显式指定的属性为 `{"axis": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gather_elements_0", 2)
```

## 输出结果

```text
data[flat 2]: 3 -> 4
y: [2, 2] -> [2, 2]
changed = 1
first [1, 1]: 3 -> 4
```

## 换一个输入位置

```python
probe("test_gather_elements_0", 0)
```

```text
data[flat 0]: 1 -> 2
y: [2, 2] -> [2, 2]
changed = 2
first [0, 0]: 1 -> 2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gather_elements_0](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gather_elements_0)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

每次都重新加载 `GatherElements` 的原始输入。改 `data` 的展平索引 2（`3` 到 `4`），`y` 有 1 项变化。改索引 0（`1` 到 `2`），变化的有 2 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_gather_elements_0` 中，若把索引 2 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
