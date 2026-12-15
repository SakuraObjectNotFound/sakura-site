---
title: "ONNX Resize：上采样 目标尺寸 三次插值"
description: "ONNX Resize（opset 19，test_resize_upsample_sizes_cubic）中，X 展平后下标 8 处的值从 9 改为 10。只动了一个数，输出却要画 48 个圈才能标完。"
pubDate: 2026-10-12
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

坐标变换与插值方式决定哪些输出依赖同一输入像素。

把输入 `X` 展平后，将索引 8 处的值从 `9` 改为 `10`。输出 `Y` 有 48 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 4, 4]` | `1, 2, 3, 4` |
| `sizes` | `int64` | `[4]` | `1, 1, 9, 10` |

模型显式指定的属性为 `{"mode": "cubic"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_resize_upsample_sizes_cubic", 8)
```

## 输出结果

```text
X[flat 8]: 9 -> 10
Y: [1, 1, 9, 10] -> [1, 1, 9, 10]
changed = 48
first [0, 0, 1, 0]: 1.39438 -> 1.375104
```

## 换一个输入位置

```python
probe("test_resize_upsample_sizes_cubic", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [1, 1, 9, 10] -> [1, 1, 9, 10]
changed = 35
first [0, 0, 0, 0]: 0.4550792 -> 1.685978
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_resize_upsample_sizes_cubic](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_resize_upsample_sizes_cubic)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Resize：上采样 缩放因子 三次插值](/zh/blog/ai-onnx-resize-upsample-scales-cubic/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

每次都重新加载 `Resize` 的原始输入。改 `X` 的展平索引 8（`9` 到 `10`），`Y` 有 48 项变化。改索引 0（`1` 到 `2`），变化的有 35 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_resize_upsample_sizes_cubic` 中，若把索引 8 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
