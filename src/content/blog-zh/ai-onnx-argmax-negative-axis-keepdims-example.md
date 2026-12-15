---
title: "ONNX ArgMax：沿负轴归约并保留维度"
description: "先别怀疑没按保存，差异确实全在容差以内。在 ONNX ArgMax 的 test_argmax_negative_axis_keepdims_example 样例里，data 展平后下标 2 处的值从 3 改为 4，其余输入不动。"
pubDate: 2026-07-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

分数改变后获胜下标可能保持不变，还要留意并列值和选取的轴。

把输入 `data` 展平后，将索引 2 处的值从 `3` 改为 `4`。输出 `result` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[2, 2]` | `2, 1, 3, 10` |

模型显式指定的属性为 `{"axis": -1, "keepdims": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_argmax_negative_axis_keepdims_example", 2)
```

## 输出结果

```text
data[flat 2]: 3 -> 4
result: [2, 1] -> [2, 1]
changed = 0
```

## 换一个输入位置

```python
probe("test_argmax_negative_axis_keepdims_example", 0)
```

```text
data[flat 0]: 2 -> 3
result: [2, 1] -> [2, 1]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_argmax_negative_axis_keepdims_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_argmax_negative_axis_keepdims_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ArgMax：保留归约轴](/zh/blog/ai-onnx-argmax-keepdims-example/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

在 `ArgMax` 中，一次把 `3` 改成 `4`，另一次把 `2` 改成 `3`，`result` 都没有出现超出容差的差异。样本只覆盖了索引 2 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

对照 [`test_argmax_no_keepdims_example`](/zh/blog/ai-onnx-argmax-no-keepdims-example/) 时，我会先核对 `axis`。本例中这一项为 `-1`，对照例中为 `1`。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

读一遍 `test_argmax_negative_axis_keepdims_example` 的输入表。想让 `result` 至少有一处可见变化，你会先改哪个值？为什么？
