---
title: "ONNX Gelu：tanh 1"
description: "在 ONNX Gelu 的 test_gelu_tanh_1 样例里，x 展平后下标 1 处的值从 0 改为 1，其余输入不动。只揪出一个变化的位置，也值得顺着下标走一遍。"
pubDate: 2026-06-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

靠近零时，门控值和输入都会影响斜率。

把输入 `x` 展平后，将索引 1 处的值从 `0` 改为 `1`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-1, 0, 1` |

模型显式指定的属性为 `{"approximate": "tanh"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gelu_tanh_1", 1)
```

## 输出结果

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 1
first [1]: 0 -> 0.841192
```

## 换一个输入位置

```python
probe("test_gelu_tanh_1", 0)
```

```text
x[flat 0]: -1 -> 0
y: [3] -> [3]
changed = 1
first [0]: -0.158808 -> 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gelu_tanh_1](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gelu_tanh_1)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Gelu：默认参数 2](/zh/blog/ai-onnx-gelu-default-2/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

在 `Gelu` 的两次实验里，`changed` 都是 1。改输入索引 1，输出 `[1]` 从 `0` 变为 `0.841192`。改索引 0，变化移到了 `[0]`，从 `-0.158808` 变为 `0`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_gelu_tanh_1` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1]` 和 `[0]`？
