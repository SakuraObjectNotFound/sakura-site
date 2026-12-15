---
title: "ONNX Acosh：反双曲余弦的单点扰动，输入形状为 [3, 4, 5]"
description: "在 ONNX Acosh 的 test_acosh 样例里，x 展平后下标 30 处的值从 3.381001 改为 4.381001，其余输入不动。输出端的独角戏，变动只落在一个位置。"
pubDate: 2026-12-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

实数输出要求输入至少为一。

把输入 `x` 展平后，将索引 30 处的值从 `3.381001` 改为 `4.381001`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `5.939322, 7.436704, 6.42487, 5.903949` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_acosh", 30)
```

## 输出结果

```text
x[flat 30]: 3.381001 -> 4.381001
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 1.888694 -> 2.157137
```

## 换一个输入位置

```python
probe("test_acosh", 0)
```

```text
x[flat 0]: 5.939322 -> 6.939322
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 2.467578 -> 2.625118
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_acosh](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_acosh)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Acosh：反双曲余弦的单点扰动](/zh/blog/ai-onnx-acosh-example/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

在 `Acosh` 的两次实验里，`changed` 都是 1。改输入索引 30，输出 `[1, 2, 0]` 从 `1.888694` 变为 `2.157137`。改索引 0，变化移到了 `[0, 0, 0]`，从 `2.467578` 变为 `2.625118`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_acosh` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2, 0]` 和 `[0, 0, 0]`？
