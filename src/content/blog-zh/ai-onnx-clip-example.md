---
title: "ONNX Clip：数值裁剪的单点扰动，输入形状为 [3]"
description: "对照表上只需要一支笔、一个圈，输出就这一处变了。ONNX Clip（opset 13，test_clip_example）中，x 展平后下标 1 处的值从 0 改为 1。"
pubDate: 2026-07-27
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

超过同一边界的多个值可以映射为相同输出。

把输入 `x` 展平后，将索引 1 处的值从 `0` 改为 `1`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-2, 0, 2` |
| `min` | `float32` | `[]` | `-1` |
| `max` | `float32` | `[]` | `1` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_clip_example", 1)
```

## 输出结果

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 1
first [1]: 0 -> 1
```

## 换一个输入位置

```python
probe("test_clip_example", 0)
```

```text
x[flat 0]: -2 -> -1
y: [3] -> [3]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_clip_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_clip_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Clip：边界内](/zh/blog/ai-onnx-clip-inbounds/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

每次都重新加载 `Clip` 的原始输入。改 `x` 的展平索引 1（`0` 到 `1`），`y` 有 1 项变化。改索引 0（`-2` 到 `-1`），没有一项变化。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_clip_example` 中，若把索引 1 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
