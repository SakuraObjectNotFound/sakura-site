---
title: "ONNX Resize：上采样 缩放因子 线性"
description: "找不同有点费眼睛，这一轮输出共变了 9 处。在 ONNX Resize 的 test_resize_upsample_scales_linear 样例里，X 展平后下标 2 处的值从 3 改为 4，其余输入不动。"
pubDate: 2026-04-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

坐标变换与插值方式决定哪些输出依赖同一输入像素。

把输入 `X` 展平后，将索引 2 处的值从 `3` 改为 `4`。输出 `Y` 有 9 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 2, 2]` | `1, 2, 3, 4` |
| `scales` | `float32` | `[4]` | `1, 1, 2, 2` |

模型显式指定的属性为 `{"mode": "linear"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_resize_upsample_scales_linear", 2)
```

## 输出结果

```text
X[flat 2]: 3 -> 4
Y: [1, 1, 4, 4] -> [1, 1, 4, 4]
changed = 9
first [0, 0, 1, 0]: 1.5 -> 1.75
```

## 换一个输入位置

```python
probe("test_resize_upsample_scales_linear", 0)
```

```text
X[flat 0]: 1 -> 2
Y: [1, 1, 4, 4] -> [1, 1, 4, 4]
changed = 9
first [0, 0, 0, 0]: 1 -> 2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_resize_upsample_scales_linear](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_resize_upsample_scales_linear)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Resize：上采样 目标尺寸 最近邻](/zh/blog/ai-onnx-resize-upsample-sizes-nearest/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

在 `Resize` 中分别改动 `X` 的展平索引 2 和 0，`Y` 各有 9 项变化，最先报告的坐标分别是 `[0, 0, 1, 0]` 和 `[0, 0, 0, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

## 思考

在 `test_resize_upsample_scales_linear` 里，若只记录 `first`，能判断这两组各 9 个位置有多少处重叠吗？还需要保存哪些索引？
