---
title: "ONNX IsInf：无穷值识别的单点扰动"
description: "在 ONNX 20 号算子集中观察无穷值识别。固定 test_isinf 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-04-07
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

只有进入或离开无穷值分类时掩码才会变化。

把输入 `x` 展平后，将索引 3 处的值从 `2.8` 改为 `3.8`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[6]` | `-1.2, nan, inf, 2.8` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_isinf", 3)
```

## 输出结果

```text
x[flat 3]: 2.8 -> 3.8
y: [6] -> [6]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_isinf](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_isinf)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX IsInf：正值](/zh/blog/ai-onnx-isinf-positive/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感
输入 `x` 的改动在输出 `y` 上没有产生超过容差的差异。我会再换一个位置或跨过一个取值边界，检验这个现象能否重现。

## 思考
这次 `y` 的 6 个值都没有超出容差。怎样用一个新的输入，区分舍入误差和算子本身屏蔽了这次变化？
