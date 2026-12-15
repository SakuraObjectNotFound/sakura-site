---
title: "ONNX OneHot：含 负轴"
description: "这次有连锁反应，2 个输出位置的差异越过了容差。在 ONNX OneHot 的 test_onehot_with_negative_axis 样例里，indices 展平后下标 2 处的值从 2 改为 3，其余输入不动。"
pubDate: 2026-05-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

类别索引移动会同时关闭原位置并点亮新位置。

把输入 `indices` 展平后，将索引 2 处的值从 `2` 改为 `3`。输出 `y` 有 2 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `indices` | `float32` | `[2, 2]` | `1, 9, 2, 4` |
| `depth` | `float32` | `[]` | `10` |
| `values` | `float32` | `[2]` | `1, 3` |

模型显式指定的属性为 `{"axis": -2}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_onehot_with_negative_axis", 2)
```

## 输出结果

```text
indices[flat 2]: 2 -> 3
y: [2, 10, 2] -> [2, 10, 2]
changed = 2
first [1, 2, 0]: 3 -> 1
```

## 换一个输入位置

```python
probe("test_onehot_with_negative_axis", 0)
```

```text
indices[flat 0]: 1 -> 2
y: [2, 10, 2] -> [2, 10, 2]
changed = 2
first [0, 1, 0]: 3 -> 1
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_onehot_with_negative_axis](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_onehot_with_negative_axis)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX OneHot：含 轴](/zh/blog/ai-onnx-onehot-with-axis/)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

在 `OneHot` 中分别改动 `indices` 的展平索引 2 和 0，`y` 各有 2 项变化，最先报告的坐标分别是 `[1, 2, 0]` 和 `[0, 1, 0]`。我会把脚本里的 `positions` 完整打印出来，求两个索引集合的交集，看看哪些输出同时受这两处输入影响。

对照 [`test_onehot_with_axis`](/zh/blog/ai-onnx-onehot-with-axis/) 时，我会先核对 `axis`。本例中这一项为 `-2`，对照例中为 `1`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

在 `test_onehot_with_negative_axis` 里，若只记录 `first`，能判断这两组各 2 个位置有多少处重叠吗？还需要保存哪些索引？
