---
title: "ONNX AveragePool：1 维输入的默认设置"
description: "在 ONNX AveragePool 的 test_averagepool_1d_default 样例里，x 展平后下标 48 处的值从 -1.613898 改为 -0.6138978，其余输入不动。这次有连锁反应，2 个输出位置的差异越过了容差。"
pubDate: 2026-01-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

只有覆盖改动位置的窗口会接收这次变化。

把输入 `x` 展平后，将索引 48 处的值从 `-1.613898` 改为 `-0.6138978`。输出 `y` 有 2 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 32]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

模型显式指定的属性为 `{"kernel_shape": [2]}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_averagepool_1d_default", 48)
```

## 输出结果

```text
x[flat 48]: -1.613898 -> -0.6138978
y: [1, 3, 31] -> [1, 3, 31]
changed = 2
first [0, 1, 15]: -0.4182037 -> 0.08179629
```

## 换一个输入位置

```python
probe("test_averagepool_1d_default", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [1, 3, 31] -> [1, 3, 31]
changed = 1
first [0, 0, 0]: 1.082105 -> 1.582105
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_averagepool_1d_default](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_averagepool_1d_default)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

每次都重新加载 `AveragePool` 的原始输入。改 `x` 的展平索引 48（`-1.613898` 到 `-0.6138978`），`y` 有 2 项变化。改索引 0（`1.764052` 到 `2.764052`），变化的有 1 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_averagepool_1d_default` 中，若把索引 48 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
