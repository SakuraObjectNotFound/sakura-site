---
title: "ONNX DepthToSpace：crd 模式"
description: "输入换了个数，输出也恰好只换了一个。巧合吗？在 ONNX DepthToSpace 的 test_depthtospace_crd_mode_example 样例里，x 展平后下标 24 处的值从 36 改为 37，其余输入不动。"
pubDate: 2026-11-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

去新的空间坐标寻找原先改动的值。

把输入 `x` 展平后，将索引 24 处的值从 `36` 改为 `37`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 8, 2, 3]` | `0, 1, 2, 3` |

模型显式指定的属性为 `{"blocksize": 2, "mode": "CRD"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_depthtospace_crd_mode_example", 24)
```

## 输出结果

```text
x[flat 24]: 36 -> 37
y: [1, 2, 4, 6] -> [1, 2, 4, 6]
changed = 1
first [0, 1, 0, 0]: 36 -> 37
```

## 换一个输入位置

```python
probe("test_depthtospace_crd_mode_example", 0)
```

```text
x[flat 0]: 0 -> 1
y: [1, 2, 4, 6] -> [1, 2, 4, 6]
changed = 1
first [0, 0, 0, 0]: 0 -> 1
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_depthtospace_crd_mode_example](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_depthtospace_crd_mode_example)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX DepthToSpace：通道转为空间位置的单点扰动](/zh/blog/ai-onnx-depthtospace-example/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

在 `DepthToSpace` 的两次实验里，`changed` 都是 1。改输入索引 24，输出 `[0, 1, 0, 0]` 从 `36` 变为 `37`。改索引 0，变化移到了 `[0, 0, 0, 0]`，从 `0` 变为 `1`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_depthtospace_crd_mode_example` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[0, 1, 0, 0]` 和 `[0, 0, 0, 0]`？
