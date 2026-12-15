---
title: "ONNX Resize：上采样 缩放因子 最近邻"
description: "只动了一个数，输出却要画 6 个圈才能标完。在 ONNX Resize 的 test_resize_upsample_scales_nearest 样例里，X 展平后下标 2 处的值从 3 改为 4，其余输入不动。"
pubDate: 2026-07-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

坐标变换与插值方式决定哪些输出依赖同一输入像素。

把输入 `X` 展平后，将索引 2 处的值从 `3` 改为 `4`。输出 `Y` 有 6 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 2, 2]` | `1, 2, 3, 4` |
| `scales` | `float32` | `[4]` | `1, 1, 2, 3` |

模型显式指定的属性为 `{"mode": "nearest"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_resize_upsample_scales_nearest", 2)
```

## 输出结果

```text
X[flat 2]: 3 -> 4
Y: [1, 1, 4, 6] -> [1, 1, 4, 6]
changed = 6
first [0, 0, 2, 0]: 3 -> 4
```

## 换一个输入位置

```python
probe("test_resize_upsample_scales_nearest", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [1, 1, 4, 6] -> [1, 1, 4, 6]
changed = 6
first [0, 0, 0, 0]: 1 -> 2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_resize_upsample_scales_nearest](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_resize_upsample_scales_nearest)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Resize：上采样 缩放因子 线性](/zh/blog/ai-onnx-resize-upsample-scales-linear/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

在 `Resize` 中分别改动 `X` 的展平索引 2 和 0，`Y` 各有 6 项变化，最先报告的坐标分别是 `[0, 0, 2, 0]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_resize_upsample_scales_nearest` 里，若只记录 `first`，能判断这两组各 6 个位置有多少处重叠吗？还需要保存哪些索引？
