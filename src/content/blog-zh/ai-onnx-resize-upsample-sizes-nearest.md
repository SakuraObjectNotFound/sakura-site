---
title: "ONNX Resize：上采样 目标尺寸 最近邻"
description: "在 ONNX 19 号算子集中观察改变采样分辨率。固定 test_resize_upsample_sizes_nearest 的形状与其他输入，改动一个元素，并逐项统计输出差异。"
pubDate: 2026-02-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

坐标变换与插值方式决定哪些输出依赖同一输入像素。

把输入 `X` 展平后，将索引 2 处的值从 `3` 改为 `4`。输出 `Y` 有 12 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 2, 2]` | `1, 2, 3, 4` |
| `sizes` | `int64` | `[4]` | `1, 1, 7, 8` |

模型显式指定的属性为 `{"mode": "nearest"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_resize_upsample_sizes_nearest", 2)
```

## 输出结果

```text
X[flat 2]: 3 -> 4
Y: [1, 1, 7, 8] -> [1, 1, 7, 8]
changed = 12
first [0, 0, 4, 0]: 3 -> 4
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_resize_upsample_sizes_nearest](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_resize_upsample_sizes_nearest)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感
我会先在输出 `Y` 的 `[0, 0, 4, 0]` 设检查点。该位置从 `3` 变到 `4`，同一输出共有 12 个位置越过容差。只看张量的第一个值可能漏掉这次变化。

## 思考
`Y` 有 44 个位置保持在容差内。选其中一个与变化位置作对照，能从索引推断它们各自依赖哪些输入吗？
