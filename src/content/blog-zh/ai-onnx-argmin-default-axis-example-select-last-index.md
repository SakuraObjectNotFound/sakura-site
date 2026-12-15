---
title: "ONNX ArgMin：使用默认轴，并列时取最后一项"
description: "先别怀疑没按保存，差异确实全在容差以内。在 ONNX ArgMin 的 test_argmin_default_axis_example_select_last_index 样例里，data 展平后下标 2 处的值从 3 改为 4，其余输入不动。"
pubDate: 2026-04-12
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

模型显式指定的属性为 `{"keepdims": 1, "select_last_index": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_argmin_default_axis_example_select_last_index", 2)
```

## 输出结果

```text
data[flat 2]: 3 -> 4
result: [1, 2] -> [1, 2]
changed = 0
```

## 换一个输入位置

```python
probe("test_argmin_default_axis_example_select_last_index", 0)
```

```text
data[flat 0]: 2 -> 3
result: [1, 2] -> [1, 2]
changed = 1
first [0, 0]: 0 -> 1
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_argmin_default_axis_example_select_last_index](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_argmin_default_axis_example_select_last_index)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ArgMin：保留归约轴](/zh/blog/ai-onnx-argmin-keepdims-example/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

每次都重新加载 `ArgMin` 的原始输入。改 `data` 的展平索引 2（`3` 到 `4`），`result` 没有一项变化。改索引 0（`2` 到 `3`），变化的有 1 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_argmin_default_axis_example_select_last_index` 中，若把索引 2 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
