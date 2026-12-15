---
title: "ONNX EyeLike：在主对角线以外填值"
description: "先别怀疑没按保存，差异确实全在容差以内。ONNX EyeLike（opset 22，test_eyelike_populate_off_main_diagonal）中，x 展平后下标 10 处的值从 70 改为 71。"
pubDate: 2026-10-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

算子读取形状信息，生成对角线图案。

把输入 `x` 展平后，将索引 10 处的值从 `70` 改为 `71`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `int32` | `[4, 5]` | `44, 47, 64, 67` |

模型显式指定的属性为 `{"dtype": 1, "k": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_eyelike_populate_off_main_diagonal", 10)
```

## 输出结果

```text
x[flat 10]: 70 -> 71
y: [4, 5] -> [4, 5]
changed = 0
```

## 换一个输入位置

```python
probe("test_eyelike_populate_off_main_diagonal", 0)
```

```text
x[flat 0]: 44 -> 45
y: [4, 5] -> [4, 5]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_eyelike_populate_off_main_diagonal](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_eyelike_populate_off_main_diagonal)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX EyeLike：含 数据类型](/zh/blog/ai-onnx-eyelike-with-dtype/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

在 `EyeLike` 中，一次把 `70` 改成 `71`，另一次把 `44` 改成 `45`，`y` 都没有出现超出容差的差异。样本只覆盖了索引 10 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

## 思考

读一遍 `test_eyelike_populate_off_main_diagonal` 的输入表。想让 `y` 至少有一处可见变化，你会先改哪个值？为什么？
