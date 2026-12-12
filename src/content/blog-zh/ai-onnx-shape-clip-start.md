---
title: "ONNX Shape：裁剪 起点"
description: "在 ONNX 23 号算子集中观察读取形状。固定 test_shape_clip_start 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-09-18
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

仅修改元素值时，返回的尺寸通常保持不变。

把输入 `x` 展平后，将索引 30 处的值从 `0.1549474` 改为 `1.154947`。输出 `y` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

模型显式指定的属性为 `{"start": -10}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_shape_clip_start", 30)
```

## 输出结果

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3] -> [3]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_shape_clip_start](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_shape_clip_start)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Shape：起点 1](/zh/blog/ai-onnx-shape-start-1/)
- [2026-09 教程归档](/zh/blog/month/2026-09/)

## 读后有感
输入 `x` 的改动在输出 `y` 上没有产生超过容差的差异。我会再换一个位置或跨过一个取值边界，检验这个现象能否重现。

## 思考
这次 `y` 的 3 个值都没有超出容差。怎样用一个新的输入，区分舍入误差和算子本身屏蔽了这次变化？
