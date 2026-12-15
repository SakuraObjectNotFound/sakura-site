---
title: "ONNX MaxPool：2 维 填充"
description: "只动了一个数，输出却要画 7 个圈才能标完。在 ONNX MaxPool 的 test_maxpool_2d_pads 样例里，x 展平后下标 1176 处的值从 0.4209183 改为 1.420918，其余输入不动。"
pubDate: 2026-02-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

值或索引的胜出者更替时，窗口输出才可能变化。

把输入 `x` 展平后，将索引 1176 处的值从 `0.4209183` 改为 `1.420918`。输出 `y` 有 7 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 28, 28]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

模型显式指定的属性为 `{"kernel_shape": [3, 3], "pads": [2, 2, 2, 2]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_maxpool_2d_pads", 1176)
```

## 输出结果

```text
x[flat 1176]: 0.4209183 -> 1.420918
y: [1, 3, 30, 30] -> [1, 3, 30, 30]
changed = 7
first [0, 1, 14, 0]: 1.221385 -> 1.420918
```

## 换一个输入位置

```python
probe("test_maxpool_2d_pads", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [1, 3, 30, 30] -> [1, 3, 30, 30]
changed = 9
first [0, 0, 0, 0]: 1.764052 -> 2.764052
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_maxpool_2d_pads](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_maxpool_2d_pads)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX MaxPool：含 argmax 2 维 固定样本 填充](/zh/blog/ai-onnx-maxpool-with-argmax-2d-precomputed-pads/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

每次都重新加载 `MaxPool` 的原始输入。改 `x` 的展平索引 1176（`0.4209183` 到 `1.420918`），`y` 有 7 项变化。改索引 0（`1.764052` 到 `2.764052`），变化的有 9 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_maxpool_2d_pads` 中，若把索引 1176 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
