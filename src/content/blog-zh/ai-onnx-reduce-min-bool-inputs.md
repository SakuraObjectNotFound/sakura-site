---
title: "ONNX ReduceMin：bool 输入"
description: "在 ONNX ReduceMin 的 test_reduce_min_bool_inputs 样例里，data 展平后下标 4 处的值从 False 改为 True，其余输入不动。满场输出，只有一处举手说数值变了。"
pubDate: 2026-03-13
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

当前最小值发生变化或被其他项超越时，归约才会改变。

把输入 `data` 展平后，将索引 4 处的值从 `False` 改为 `True`。输出 `reduced` 有 1 个位置的数值发生变化。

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

probe("test_reduce_min_bool_inputs", 4)
```

## 输出结果

```text
data[flat 4]: False -> True
reduced: [4, 1] -> [4, 1]
changed = 1
first [2, 0]: False -> True
```

## 换一个输入位置

```python
probe("test_reduce_min_bool_inputs", 0)
```

```text
data[flat 0]: True -> False
reduced: [4, 1] -> [4, 1]
changed = 1
first [0, 0]: True -> False
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_reduce_min_bool_inputs](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reduce_min_bool_inputs)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

在 `ReduceMin` 的两次实验里，`changed` 都是 1。改输入索引 4，输出 `[2, 0]` 从 `False` 变为 `True`。改索引 0，变化移到了 `[0, 0]`，从 `True` 变为 `False`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_reduce_min_bool_inputs` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[2, 0]` 和 `[0, 0]`？
