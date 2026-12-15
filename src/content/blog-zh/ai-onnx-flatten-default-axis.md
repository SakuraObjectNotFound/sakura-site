---
title: "ONNX Flatten：采用默认轴时，索引 60 落在第几行？"
description: "给这组数字换张座位表，先猜坐标再查答案。把 120 个值排成 5 行、24 列。先在纸上推算一个元素的新坐标，再用 ONNX 的测试数据验证。"
pubDate: 2026-08-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

模型省略了 axis 属性，默认值是 1。这里第一维是 5，余下三维并成 4 × 3 × 2 = 24 列。

行列从 0 开始编号。把索引 60 除以每行的元素数，得到 `60 = 2 × 24 + 12`。商是行号，余数是列号，所以要找的位置是 `[2, 12]`。

把输入 `a` 展平后，将索引 60 处的值从 `0.1589696` 改为 `1.15897`。输出 `b` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `a` | `float32` | `[5, 4, 3, 2]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |

该节点没有写入显式属性。可在下面链接的模型文件中核对节点及输入排列。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_flatten_default_axis", 60)
```

## 输出结果

```text
a[flat 60]: 0.1589696 -> 1.15897
b: [5, 24] -> [5, 24]
changed = 1
first [2, 12]: 0.1589696 -> 1.15897
```

## 换一个输入位置

```python
probe("test_flatten_default_axis", 0)
```

```text
a[flat 0]: 0.5488135 -> 1.548814
b: [5, 24] -> [5, 24]
changed = 1
first [0, 0]: 0.5488135 -> 1.548814
```

## 资料与延伸阅读
- [ONNX Flatten · opset 23](https://onnx.ai/onnx/operators/onnx__Flatten.html#flatten-23)
- [2025-05-12 · ONNX 1.18.0 · test_flatten_default_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_flatten_default_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Flatten：axis = -4 时，索引 60 落在第几行？](/zh/blog/ai-onnx-flatten-negative-axis4/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

在 `Flatten` 的两次实验里，`changed` 都是 1。改输入索引 60，输出 `[2, 12]` 从 `0.1589696` 变为 `1.15897`。改索引 0，变化移到了 `[0, 0]`，从 `0.5488135` 变为 `1.548814`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_flatten_default_axis` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[2, 12]` 和 `[0, 0]`？
