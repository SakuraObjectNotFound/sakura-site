---
title: "ONNX CastLike：DOUBLE 转 浮点"
description: "对照表上只需要一支笔、一个圈，输出就这一处变了。ONNX CastLike（opset 23，test_castlike_DOUBLE_to_FLOAT）中，input 展平后下标 6 处的值从 0.2088768 改为 1.208877。"
pubDate: 2026-09-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

第二个张量为第一个张量指定目标类型。

把输入 `input` 展平后，将索引 6 处的值从 `0.2088768` 改为 `1.208877`。输出 `output` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float64` | `[3, 4]` | `0.3154284, 0.3637108, 0.5701968, 0.4386015` |
| `like` | `float32` | `[1]` | `0.3154283` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_castlike_DOUBLE_to_FLOAT", 6)
```

## 输出结果

```text
input[flat 6]: 0.2088768 -> 1.208877
output: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: 0.2088768 -> 1.208877
```

## 换一个输入位置

```python
probe("test_castlike_DOUBLE_to_FLOAT", 0)
```

```text
input[flat 0]: 0.3154284 -> 1.315428
output: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: 0.3154283 -> 1.315428
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_castlike_DOUBLE_to_FLOAT](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_castlike_DOUBLE_to_FLOAT)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX CastLike：浮点 转 DOUBLE](/zh/blog/ai-onnx-castlike-float-to-double/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

在 `CastLike` 的两次实验里，`changed` 都是 1。改输入索引 6，输出 `[1, 2]` 从 `0.2088768` 变为 `1.208877`。改索引 0，变化移到了 `[0, 0]`，从 `0.3154283` 变为 `1.315428`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_castlike_DOUBLE_to_FLOAT` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2]` 和 `[0, 0]`？
