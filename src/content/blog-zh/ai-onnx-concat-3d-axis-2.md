---
title: "ONNX Concat：沿轴 2 处理 3 维张量"
description: "在 ONNX Concat 的 test_concat_3d_axis_2 样例里，value0 展平后下标 4 处的值从 5 改为 6，其余输入不动。谁跟着变了？逐项点名，输出里只有一个位置应声。"
pubDate: 2026-01-20
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

拼接轴决定每个来源在输出中的起点。

把输入 `value0` 展平后，将索引 4 处的值从 `5` 改为 `6`。输出 `output` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `value0` | `float32` | `[2, 2, 2]` | `1, 2, 3, 4` |
| `value1` | `float32` | `[2, 2, 2]` | `9, 10, 11, 12` |

模型显式指定的属性为 `{"axis": 2}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_concat_3d_axis_2", 4)
```

## 输出结果

```text
value0[flat 4]: 5 -> 6
output: [2, 2, 4] -> [2, 2, 4]
changed = 1
first [1, 0, 0]: 5 -> 6
```

## 换一个输入位置

```python
probe("test_concat_3d_axis_2", 0)
```

```text
value0[flat 0]: 1 -> 2
output: [2, 2, 4] -> [2, 2, 4]
changed = 1
first [0, 0, 0]: 1 -> 2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_concat_3d_axis_2](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_concat_3d_axis_2)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Concat：3 维 轴 0](/zh/blog/ai-onnx-concat-3d-axis-0/)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

在 `Concat` 的两次实验里，`changed` 都是 1。改输入索引 4，输出 `[1, 0, 0]` 从 `5` 变为 `6`。改索引 0，变化移到了 `[0, 0, 0]`，从 `1` 变为 `2`。只检查变化数量，坐标写错了也察觉不到。

对照 [`test_concat_3d_axis_0`](/zh/blog/ai-onnx-concat-3d-axis-0/) 时，我会先核对 `axis`。本例中这一项为 `2`，对照例中为 `0`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

给 `test_concat_3d_axis_2` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 0, 0]` 和 `[0, 0, 0]`？
