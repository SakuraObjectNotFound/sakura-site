---
title: "ONNX ReduceMax：bool 输入"
description: "数值侦探这次空手而归，逐项检查也没有差异越过容差。在 ONNX ReduceMax 的 test_reduce_max_bool_inputs 样例里，data 展平后下标 4 处的值从 False 改为 True，其余输入不动。"
pubDate: 2026-10-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

修改非最大项时，归约结果可能不变。

把输入 `data` 展平后，将索引 4 处的值从 `False` 改为 `True`。输出 `reduced` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `bool` | `[4, 2]` | `True, True, True, False` |
| `axes` | `int64` | `[1]` | `1` |

模型显式指定的属性为 `{"keepdims": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reduce_max_bool_inputs", 4)
```

## 输出结果

```text
data[flat 4]: False -> True
reduced: [4, 1] -> [4, 1]
changed = 0
```

## 换一个输入位置

```python
probe("test_reduce_max_bool_inputs", 0)
```

```text
data[flat 0]: True -> False
reduced: [4, 1] -> [4, 1]
changed = 0
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_reduce_max_bool_inputs](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_max_bool_inputs)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ReduceMax：移除归约轴](/zh/blog/ai-onnx-reduce-max-do-not-keepdims-example/)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

在 `ReduceMax` 中，一次把 `False` 改成 `True`，另一次把 `True` 改成 `False`，`reduced` 都没有出现超出容差的差异。样本只覆盖了索引 4 和 0 的这两次改动。我会先保留改动前后的输入值，再找一个能让输出改变的例子。

## 思考

读一遍 `test_reduce_max_bool_inputs` 的输入表。想让 `reduced` 至少有一处可见变化，你会先改哪个值？为什么？
