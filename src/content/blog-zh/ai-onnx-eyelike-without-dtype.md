---
title: "ONNX EyeLike：不含 数据类型"
description: "数值侦探这次空手而归，逐项检查也没有差异越过容差。在 ONNX EyeLike 的 test_eyelike_without_dtype 样例里，x 展平后下标 8 处的值从 36 改为 37，其余输入不动。"
pubDate: 2026-12-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

算子读取形状信息，生成对角线图案。

把输入 `x` 展平后，将索引 8 处的值从 `36` 改为 `37`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `int32` | `[4, 4]` | `44, 47, 64, 67` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_eyelike_without_dtype", 8)
```

## 输出结果

```text
x[flat 8]: 36 -> 37
y: [4, 4] -> [4, 4]
changed = 0
```

## 换一个输入位置

```python
probe("test_eyelike_without_dtype", 0)
```

```text
x[flat 0]: 44 -> 45
y: [4, 4] -> [4, 4]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_eyelike_without_dtype](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_eyelike_without_dtype)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX EyeLike：populate 偏离 主 对角线](/zh/blog/ai-onnx-eyelike-populate-off-main-diagonal/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

在 `EyeLike` 中，一次把 `36` 改成 `37`，另一次把 `44` 改成 `45`，`y` 都没有出现超出容差的差异。样本只覆盖了索引 8 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

## 思考

读一遍 `test_eyelike_without_dtype` 的输入表。想让 `y` 至少有一处可见变化，你会先改哪个值？为什么？
