---
title: "ONNX CastLike：浮点 转 DOUBLE"
description: "ONNX CastLike（opset 23，test_castlike_FLOAT_to_DOUBLE）中，input 展平后下标 6 处的值从 0.7781568 改为 1.778157。把两份输出叠起来，容差之外只亮一个点。"
pubDate: 2026-07-31
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

第二个张量为第一个张量指定目标类型。

把输入 `input` 展平后，将索引 6 处的值从 `0.7781568` 改为 `1.778157`。输出 `output` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float32` | `[3, 4]` | `0.5680445, 0.9255967, 0.07103606, 0.0871293` |
| `like` | `float64` | `[1]` | `0.5680445` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_castlike_FLOAT_to_DOUBLE", 6)
```

## 输出结果

```text
input[flat 6]: 0.7781568 -> 1.778157
output: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: 0.7781568 -> 1.778157
```

## 换一个输入位置

```python
probe("test_castlike_FLOAT_to_DOUBLE", 0)
```

```text
input[flat 0]: 0.5680445 -> 1.568045
output: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: 0.5680445 -> 1.568045
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_castlike_FLOAT_to_DOUBLE](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_castlike_FLOAT_to_DOUBLE)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX CastLike：FLOAT16 转 浮点](/zh/blog/ai-onnx-castlike-float16-to-float/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

在 `CastLike` 的两次实验里，`changed` 都是 1。改输入索引 6，输出 `[1, 2]` 从 `0.7781568` 变为 `1.778157`。改索引 0，变化移到了 `[0, 0]`，从 `0.5680445` 变为 `1.568045`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_castlike_FLOAT_to_DOUBLE` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2]` 和 `[0, 0]`？
