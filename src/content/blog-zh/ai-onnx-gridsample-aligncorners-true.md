---
title: "ONNX GridSample：角点对齐 true"
description: "只动了一个数，输出却要画 6 个圈才能标完。ONNX GridSample（opset 22，test_gridsample_aligncorners_true）中，X 展平后下标 3 处的值从 3 改为 4。"
pubDate: 2026-12-09
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

插值和越界处理决定每个输出使用哪些来源像素。

把输入 `X` 展平后，将索引 3 处的值从 `3` 改为 `4`。输出 `Y` 有 6 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[1, 1, 3, 2]` | `0, 1, 2, 3` |
| `Grid` | `float32` | `[1, 2, 4, 2]` | `-1, -1, -0.5, -0.5` |

模型显式指定的属性为 `{"align_corners": 1, "mode": "linear"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gridsample_aligncorners_true", 3)
```

## 输出结果

```text
X[flat 3]: 3 -> 4
Y: [1, 1, 2, 4] -> [1, 1, 2, 4]
changed = 6
first [0, 0, 0, 1]: 1.25 -> 1.375
```

## 换一个输入位置

```python
probe("test_gridsample_aligncorners_true", 0)
```

```text
X[flat 0]: 0 -> 1
Y: [1, 1, 2, 4] -> [1, 1, 2, 4]
changed = 4
first [0, 0, 0, 0]: 0 -> 1
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gridsample_aligncorners_true](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gridsample_aligncorners_true)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX GridSample：反射 填充](/zh/blog/ai-onnx-gridsample-reflection-padding/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

每次都重新加载 `GridSample` 的原始输入。改 `X` 的展平索引 3（`3` 到 `4`），`Y` 有 6 项变化。改索引 0（`0` 到 `1`），变化的有 4 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_gridsample_aligncorners_true` 中，若把索引 3 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
