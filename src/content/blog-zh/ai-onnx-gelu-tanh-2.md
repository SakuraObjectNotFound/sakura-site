---
title: "ONNX Gelu：tanh 2"
description: "在 ONNX Gelu 的 test_gelu_tanh_2 样例里，x 展平后下标 30 处的值从 0.1549474 改为 1.154947，其余输入不动。输出端的独角戏，变动只落在一个位置。"
pubDate: 2026-09-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

靠近零时，门控值和输入都会影响斜率。

把输入 `x` 展平后，将索引 30 处的值从 `0.1549474` 改为 `1.154947`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

模型显式指定的属性为 `{"approximate": "tanh"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gelu_tanh_2", 30)
```

## 输出结果

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0.08701343 -> 1.011467
```

## 换一个输入位置

```python
probe("test_gelu_tanh_2", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 1.695407 -> 2.756633
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gelu_tanh_2](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gelu_tanh_2)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Gelu：tanh 1](/zh/blog/ai-onnx-gelu-tanh-1/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

在 `Gelu` 的两次实验里，`changed` 都是 1。改输入索引 30，输出 `[1, 2, 0]` 从 `0.08701343` 变为 `1.011467`。改索引 0，变化移到了 `[0, 0, 0]`，从 `1.695407` 变为 `2.756633`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_gelu_tanh_2` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2, 0]` 和 `[0, 0, 0]`？
