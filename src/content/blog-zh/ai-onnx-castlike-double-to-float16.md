---
title: "ONNX CastLike：DOUBLE 转 FLOAT16"
description: "在 ONNX CastLike 的 test_castlike_DOUBLE_to_FLOAT16 样例里，input 展平后下标 6 处的值从 0.8209932 改为 1.820993，其余输入不动。先猜变化会传多远。揭晓答案，输出只动了一处。"
pubDate: 2026-11-16
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

第二个张量为第一个张量指定目标类型。

把输入 `input` 展平后，将索引 6 处的值从 `0.8209932` 改为 `1.820993`。输出 `output` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `input` | `float64` | `[3, 4]` | `0.1589696, 0.1103751, 0.6563296, 0.138183` |
| `like` | `float16` | `[1]` | `0.1589355` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_castlike_DOUBLE_to_FLOAT16", 6)
```

## 输出结果

```text
input[flat 6]: 0.8209932 -> 1.820993
output: [3, 4] -> [3, 4]
changed = 1
first [1, 2]: 0.8208008 -> 1.821289
```

## 换一个输入位置

```python
probe("test_castlike_DOUBLE_to_FLOAT16", 0)
```

```text
input[flat 0]: 0.1589696 -> 1.15897
output: [3, 4] -> [3, 4]
changed = 1
first [0, 0]: 0.1589355 -> 1.15918
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_castlike_DOUBLE_to_FLOAT16](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_castlike_DOUBLE_to_FLOAT16)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX CastLike：FLOAT16 转 DOUBLE](/zh/blog/ai-onnx-castlike-float16-to-double/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

在 `CastLike` 的两次实验里，`changed` 都是 1。改输入索引 6，输出 `[1, 2]` 从 `0.8208008` 变为 `1.821289`。改索引 0，变化移到了 `[0, 0]`，从 `0.1589355` 变为 `1.15918`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_castlike_DOUBLE_to_FLOAT16` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2]` 和 `[0, 0]`？
