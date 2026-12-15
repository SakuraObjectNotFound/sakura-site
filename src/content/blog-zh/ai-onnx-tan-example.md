---
title: "ONNX Tan：正切的单点扰动，输入形状为 [3]"
description: "ONNX Tan（opset 22，test_tan_example）中，x 展平后下标 1 处的值从 0 改为 1。满场输出，只有一处举手说数值变了。"
pubDate: 2026-10-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

解释较大差异前，核对起始角度距离极点有多远。

把输入 `x` 展平后，将索引 1 处的值从 `0` 改为 `1`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3]` | `-1, 0, 1` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_tan_example", 1)
```

## 输出结果

```text
x[flat 1]: 0 -> 1
y: [3] -> [3]
changed = 1
first [1]: 0 -> 1.557408
```

## 换一个输入位置

```python
probe("test_tan_example", 0)
```

```text
x[flat 0]: -1 -> 0
y: [3] -> [3]
changed = 1
first [0]: -1.557408 -> 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_tan_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_tan_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Tan：正切的单点扰动](/zh/blog/ai-onnx-tan/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

在 `Tan` 的两次实验里，`changed` 都是 1。改输入索引 1，输出 `[1]` 从 `0` 变为 `1.557408`。改索引 0，变化移到了 `[0]`，从 `-1.557408` 变为 `0`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_tan_example` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1]` 和 `[0]`？
