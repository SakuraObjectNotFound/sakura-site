---
title: "ONNX IsInf：负值"
description: "这回输出很沉得住气，没一个位置超出容差。在 ONNX IsInf 的 test_isinf_negative 样例里，x 展平后下标 3 处的值从 -3.6 改为 -2.6，其余输入不动。"
pubDate: 2026-11-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

只有进入或离开无穷值分类时掩码才会变化。

把输入 `x` 展平后，将索引 3 处的值从 `-3.6` 改为 `-2.6`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[6]` | `-1.7, nan, inf, -3.6` |

模型显式指定的属性为 `{"detect_positive": 0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_isinf_negative", 3)
```

## 输出结果

```text
x[flat 3]: -3.6 -> -2.6
y: [6] -> [6]
changed = 0
```

## 换一个输入位置

```python
probe("test_isinf_negative", 0)
```

```text
x[flat 0]: -1.7 -> -0.7
y: [6] -> [6]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_isinf_negative](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_isinf_negative)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX IsInf：无穷值识别的单点扰动](/zh/blog/ai-onnx-isinf/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

在 `IsInf` 中，一次把 `-3.6` 改成 `-2.6`，另一次把 `-1.7` 改成 `-0.7`，`y` 都没有出现超出容差的差异。样本只覆盖了索引 3 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

## 思考

读一遍 `test_isinf_negative` 的输入表。想让 `y` 至少有一处可见变化，你会先改哪个值？为什么？
