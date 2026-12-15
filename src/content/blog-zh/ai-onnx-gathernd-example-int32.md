---
title: "ONNX GatherND：int32"
description: "这回输出很沉得住气，没一个位置超出容差。在 ONNX GatherND 的 test_gathernd_example_int32 样例里，data 展平后下标 2 处的值从 2 改为 3，其余输入不动。"
pubDate: 2026-05-24
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

每组下标的长度决定复制进输出的切片范围。

把输入 `data` 展平后，将索引 2 处的值从 `2` 改为 `3`。输出 `output` 的数值都在允许的误差范围内。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `int32` | `[2, 2]` | `0, 1, 2, 3` |
| `indices` | `int64` | `[2, 2]` | `0, 0, 1, 1` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_gathernd_example_int32", 2)
```

## 输出结果

```text
data[flat 2]: 2 -> 3
output: [2] -> [2]
changed = 0
```

## 换一个输入位置

```python
probe("test_gathernd_example_int32", 0)
```

```text
data[flat 0]: 0 -> 1
output: [2] -> [2]
changed = 1
first [0]: 0 -> 1
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_gathernd_example_int32](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_gathernd_example_int32)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-05 教程归档](/zh/blog/month/2026-05/)

## 读后有感

每次都重新加载 `GatherND` 的原始输入。改 `data` 的展平索引 2（`2` 到 `3`），`output` 没有一项变化。改索引 0（`0` 到 `1`），变化的有 1 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_gathernd_example_int32` 中，若把索引 2 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
