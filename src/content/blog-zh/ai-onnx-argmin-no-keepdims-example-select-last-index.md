---
title: "ONNX ArgMin：移除归约轴，并列时取最后一项"
description: "输出集体保密，容差之外找不到一条线索。ONNX ArgMin（opset 13，test_argmin_no_keepdims_example_select_last_index）中，data 展平后下标 2 处的值从 3 改为 4。"
pubDate: 2026-10-15
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

当前最小值升高后，获选下标可能移动；并列时要核对选取规则。

把输入 `data` 展平后，将索引 2 处的值从 `3` 改为 `4`。输出 `result` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[2, 2]` | `2, 2, 3, 10` |

模型显式指定的属性为 `{"axis": 1, "keepdims": 0, "select_last_index": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_argmin_no_keepdims_example_select_last_index", 2)
```

## 输出结果

```text
data[flat 2]: 3 -> 4
result: [2] -> [2]
changed = 0
```

## 换一个输入位置

```python
probe("test_argmin_no_keepdims_example_select_last_index", 0)
```

```text
data[flat 0]: 2 -> 3
result: [2] -> [2]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_argmin_no_keepdims_example_select_last_index](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_argmin_no_keepdims_example_select_last_index)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ArgMin：移除归约轴](/zh/blog/ai-onnx-argmin-no-keepdims-example/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

在 `ArgMin` 中，一次把 `3` 改成 `4`，另一次把 `2` 改成 `3`，`result` 都没有出现超出容差的差异。样本只覆盖了索引 2 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

对照 [`test_argmin_no_keepdims_example`](/zh/blog/ai-onnx-argmin-no-keepdims-example/) 时，我会先核对 `select_last_index`。本例中这一项为 `1`，对照例省略了这一项。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

读一遍 `test_argmin_no_keepdims_example_select_last_index` 的输入表。想让 `result` 至少有一处可见变化，你会先改哪个值？为什么？
