---
title: "ONNX Hardmax：一 hot"
description: "谁说一人只能带一位朋友？输出端有 2 处变化。ONNX Hardmax（opset 13，test_hardmax_one_hot）中，x 展平后下标 2 处的值从 3 改为 4。"
pubDate: 2026-11-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

分数变化后，获胜位置的独热掩码也可能保持不变。

把输入 `x` 展平后，将索引 2 处的值从 `3` 改为 `4`。输出 `y` 有 2 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 4]` | `3, 3, 3, 1` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_hardmax_one_hot", 2)
```

## 输出结果

```text
x[flat 2]: 3 -> 4
y: [1, 4] -> [1, 4]
changed = 2
first [0, 0]: 1 -> 0
```

## 换一个输入位置

```python
probe("test_hardmax_one_hot", 0)
```

```text
x[flat 0]: 3 -> 4
y: [1, 4] -> [1, 4]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_hardmax_one_hot](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_hardmax_one_hot)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Hardmax：轴 0](/zh/blog/ai-onnx-hardmax-axis-0/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

每次都重新加载 `Hardmax` 的原始输入。改 `x` 的展平索引 2（`3` 到 `4`），`y` 有 2 项变化。改索引 0（`3` 到 `4`），没有一项变化。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_hardmax_one_hot` 中，若把索引 2 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
