---
title: "ONNX Cast：浮点 转 BFLOAT16"
description: "先猜变化会传多远。揭晓答案，输出只动了一处。ONNX Cast（opset 23，test_cast_FLOAT_to_BFLOAT16）中，input 展平后下标 6 处的值从 0.2108719 改为 1.210872。"
pubDate: 2026-09-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

将目标类型与数值一起看，留意舍入和目标能表示的范围。

把输入 `input` 展平后，将索引 6 处的值从 `0.2108719` 改为 `1.210872`。输出 `output` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float32` | `[3, 4]` | `0.4789255, 0.4803367, 0.4996849, 0.8191054` |

模型显式指定的属性为 `{"to": 16}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_cast_FLOAT_to_BFLOAT16", 6)
```

## 输出结果

```text
input[flat 6]: 0.2108719 -> 1.210872
output: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: 15959 -> 16282
```

## 换一个输入位置

```python
probe("test_cast_FLOAT_to_BFLOAT16", 0)
```

```text
input[flat 0]: 0.4789255 -> 1.478925
output: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: 16117 -> 16317
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_cast_FLOAT_to_BFLOAT16](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_cast_FLOAT_to_BFLOAT16)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Cast：浮点 转 FLOAT16](/zh/blog/ai-onnx-cast-float-to-float16/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

在 `Cast` 的两次实验里，`changed` 都是 1。改输入索引 6，输出 `[1, 2]` 从 `15959` 变为 `16282`。改索引 0，变化移到了 `[0, 0]`，从 `16117` 变为 `16317`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_cast_FLOAT_to_BFLOAT16` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2]` 和 `[0, 0]`？
