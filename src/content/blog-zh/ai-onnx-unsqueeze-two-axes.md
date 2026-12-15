---
title: "ONNX Unsqueeze：二 轴组"
description: "改一个，动一个。可它们的下标也一样吗？ONNX Unsqueeze（opset 23，test_unsqueeze_two_axes）中，x 展平后下标 30 处的值从 0.1549474 改为 1.154947。"
pubDate: 2026-04-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

插入长度为一的轴会移动坐标编号，数据顺序保持不变。

把输入 `x` 展平后，将索引 30 处的值从 `0.1549474` 改为 `1.154947`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |
| `axes` | `int64` | `[2]` | `1, 4` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_unsqueeze_two_axes", 30)
```

## 输出结果

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 1, 4, 5, 1] -> [3, 1, 4, 5, 1]
changed = 1
first [1, 0, 2, 0, 0]: 0.1549474 -> 1.154947
```

## 换一个输入位置

```python
probe("test_unsqueeze_two_axes", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 1, 4, 5, 1] -> [3, 1, 4, 5, 1]
changed = 1
first [0, 0, 0, 0, 0]: 1.764052 -> 2.764052
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_unsqueeze_two_axes](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_unsqueeze_two_axes)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Unsqueeze：轴 1](/zh/blog/ai-onnx-unsqueeze-axis-1/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

在 `Unsqueeze` 的两次实验里，`changed` 都是 1。改输入索引 30，输出 `[1, 0, 2, 0, 0]` 从 `0.1549474` 变为 `1.154947`。改索引 0，变化移到了 `[0, 0, 0, 0, 0]`，从 `1.764052` 变为 `2.764052`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_unsqueeze_two_axes` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 0, 2, 0, 0]` 和 `[0, 0, 0, 0, 0]`？
