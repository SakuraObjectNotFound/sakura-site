---
title: "ONNX GatherElements：1"
description: "数值侦探这次空手而归，逐项检查也没有差异越过容差。ONNX GatherElements（opset 13，test_gather_elements_1）中，data 展平后下标 4 处的值从 5 改为 6。"
pubDate: 2026-10-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

每个输出沿索引张量和选定轴组成的坐标取值。

把输入 `data` 展平后，将索引 4 处的值从 `5` 改为 `6`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[3, 3]` | `1, 2, 3, 4` |
| `indices` | `int64` | `[2, 3]` | `1, 2, 0, 2` |

模型显式指定的属性为 `{"axis": 0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gather_elements_1", 4)
```

## 输出结果

```text
data[flat 4]: 5 -> 6
y: [2, 3] -> [2, 3]
changed = 0
```

## 换一个输入位置

```python
probe("test_gather_elements_1", 0)
```

```text
data[flat 0]: 1 -> 2
y: [2, 3] -> [2, 3]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gather_elements_1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gather_elements_1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX GatherElements：0](/zh/blog/ai-onnx-gather-elements-0/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

在 `GatherElements` 中，一次把 `5` 改成 `6`，另一次把 `1` 改成 `2`，`y` 都没有出现超出容差的差异。样本只覆盖了索引 4 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

## 思考

读一遍 `test_gather_elements_1` 的输入表。想让 `y` 至少有一处可见变化，你会先改哪个值？为什么？
