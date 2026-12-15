---
title: "ONNX Selu：缩放指数线性激活的单点扰动，输入形状为 [3, 4, 5]"
description: "ONNX Selu（opset 22，test_selu）中，x 展平后下标 30 处的值从 0.1549474 改为 1.154947。改一个，动一个。可它们的下标也一样吗？"
pubDate: 2026-08-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

在较小输入上，缩放系数与负半轴分支都可能影响结果。

把输入 `x` 展平后，将索引 30 处的值从 `0.1549474` 改为 `1.154947`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

模型显式指定的属性为 `{"alpha": 2.0, "gamma": 3.0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_selu", 30)
```

## 输出结果

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0.4648423 -> 3.464842
```

## 换一个输入位置

```python
probe("test_selu", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 5.292157 -> 8.292157
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_selu](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_selu)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Selu：缩放指数线性激活的单点扰动](/zh/blog/ai-onnx-selu-example/)
- [2026-08 教程归档](/zh/blog/month/2026-08/)

## 读后有感

在 `Selu` 的两次实验里，`changed` 都是 1。改输入索引 30，输出 `[1, 2, 0]` 从 `0.4648423` 变为 `3.464842`。改索引 0，变化移到了 `[0, 0, 0]`，从 `5.292157` 变为 `8.292157`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_selu` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2, 0]` 和 `[0, 0, 0]`？
