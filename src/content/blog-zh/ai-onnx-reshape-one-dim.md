---
title: "ONNX Reshape：一 维度"
description: "在 ONNX Reshape 的 test_reshape_one_dim 样例里，data 展平后下标 12 处的值从 0.5680445 改为 1.568045，其余输入不动。改动有凭有据，输出却没露出超过容差的破绽。"
pubDate: 2026-01-11
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

合法的目标形状会保留展平后的元素顺序。

把输入 `data` 展平后，将索引 12 处的值从 `0.5680445` 改为 `1.568045`。输出 `reshaped` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[2, 3, 4]` | `0.5488135, 0.7151893, 0.6027634, 0.5448832` |
| `shape` | `int64` | `[1]` | `24` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_reshape_one_dim", 12)
```

## 输出结果

```text
data[flat 12]: 0.5680445 -> 1.568045
reshaped: [24] -> [24]
changed = 1
first [12]: 0.5680445 -> 1.568045
```

## 换一个输入位置

```python
probe("test_reshape_one_dim", 0)
```

```text
data[flat 0]: 0.5488135 -> 1.548814
reshaped: [24] -> [24]
changed = 1
first [0]: 0.5488135 -> 1.548814
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_reshape_one_dim](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_reshape_one_dim)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-01 教程归档](/zh/blog/month/2026-01/)

## 读后有感

在 `Reshape` 的两次实验里，`changed` 都是 1。改输入索引 12，输出 `[12]` 从 `0.5680445` 变为 `1.568045`。改索引 0，变化移到了 `[0]`，从 `0.5488135` 变为 `1.548814`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_reshape_one_dim` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[12]` 和 `[0]`？
