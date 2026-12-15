---
title: "ONNX IsInf：正值"
description: "给输入留个记号，输出端却找不到超出容差的痕迹。在 ONNX IsInf 的 test_isinf_positive 样例里，x 展平后下标 3 处的值从 3.6 改为 4.6，其余输入不动。"
pubDate: 2026-02-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

只有进入或离开无穷值分类时掩码才会变化。

把输入 `x` 展平后，将索引 3 处的值从 `3.6` 改为 `4.6`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[6]` | `-1.7, nan, inf, 3.6` |

模型显式指定的属性为 `{"detect_negative": 0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_isinf_positive", 3)
```

## 输出结果

```text
x[flat 3]: 3.6 -> 4.6
y: [6] -> [6]
changed = 0
```

## 换一个输入位置

```python
probe("test_isinf_positive", 0)
```

```text
x[flat 0]: -1.7 -> -0.7
y: [6] -> [6]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_isinf_positive](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_isinf_positive)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

在 `IsInf` 中，一次把 `3.6` 改成 `4.6`，另一次把 `-1.7` 改成 `-0.7`，`y` 都没有出现超出容差的差异。样本只覆盖了索引 3 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

## 思考

读一遍 `test_isinf_positive` 的输入表。想让 `y` 至少有一处可见变化，你会先改哪个值？为什么？
