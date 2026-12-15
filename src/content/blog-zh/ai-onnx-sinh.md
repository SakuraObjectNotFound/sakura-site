---
title: "ONNX Sinh：双曲正弦的单点扰动，输入形状为 [3, 4, 5]"
description: "输入换了个数，输出也恰好只换了一个。巧合吗？ONNX Sinh（opset 22，test_sinh）中，x 展平后下标 30 处的值从 0.1549474 改为 1.154947。"
pubDate: 2026-12-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

输入绝对值越大，一单位输入引起的变化通常越明显。

把输入 `x` 展平后，将索引 30 处的值从 `0.1549474` 改为 `1.154947`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_sinh", 30)
```

## 输出结果

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0.1555682 -> 1.429391
```

## 换一个输入位置

```python
probe("test_sinh", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 2.832345 -> 7.900482
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_sinh](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_sinh)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Sinh：双曲正弦的单点扰动](/zh/blog/ai-onnx-sinh-example/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

在 `Sinh` 的两次实验里，`changed` 都是 1。改输入索引 30，输出 `[1, 2, 0]` 从 `0.1555682` 变为 `1.429391`。改索引 0，变化移到了 `[0, 0, 0]`，从 `2.832345` 变为 `7.900482`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_sinh` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2, 0]` 和 `[0, 0, 0]`？
