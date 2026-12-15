---
title: "ONNX Log：自然对数的单点扰动，输入形状为 [3, 4, 5]"
description: "把两份输出叠起来，容差之外只亮一个点。在 ONNX Log 的 test_log 样例里，x 展平后下标 30 处的值从 1.167597 改为 2.167597，其余输入不动。"
pubDate: 2026-09-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

实数有限输出要求先核对输入位于正数域。

把输入 `x` 展平后，将索引 30 处的值从 `1.167597` 改为 `2.167597`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `5.83604, 1.492059, 2.661096, 9.401725` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_log", 30)
```

## 输出结果

```text
x[flat 30]: 1.167597 -> 2.167597
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0.1549474 -> 0.773619
```

## 换一个输入位置

```python
probe("test_log", 0)
```

```text
x[flat 0]: 5.83604 -> 6.83604
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 1.764052 -> 1.922209
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_log](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_log)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Log：自然对数的单点扰动](/zh/blog/ai-onnx-log-example/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感

在 `Log` 的两次实验里，`changed` 都是 1。改输入索引 30，输出 `[1, 2, 0]` 从 `0.1549474` 变为 `0.773619`。改索引 0，变化移到了 `[0, 0, 0]`，从 `1.764052` 变为 `1.922209`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_log` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2, 0]` 和 `[0, 0, 0]`？
