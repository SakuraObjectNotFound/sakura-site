---
title: "ONNX CumSum：1 维 排除当前项"
description: "一颗石子落下去，输出里数到了 2 处涟漪。在 ONNX CumSum 的 test_cumsum_1d_exclusive 样例里，x 展平后下标 2 处的值从 3 改为 4，其余输入不动。"
pubDate: 2026-02-08
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

轴和方向决定后续哪些位置继承本次改动。

把输入 `x` 展平后，将索引 2 处的值从 `3` 改为 `4`。输出 `y` 有 2 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float64` | `[5]` | `1, 2, 3, 4` |
| `axis` | `int32` | `[]` | `0` |

模型显式指定的属性为 `{"exclusive": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_cumsum_1d_exclusive", 2)
```

## 输出结果

```text
x[flat 2]: 3 -> 4
y: [5] -> [5]
changed = 2
first [3]: 6 -> 7
```

## 换一个输入位置

```python
probe("test_cumsum_1d_exclusive", 0)
```

```text
x[flat 0]: 1 -> 2
y: [5] -> [5]
changed = 4
first [1]: 1 -> 2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_cumsum_1d_exclusive](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_cumsum_1d_exclusive)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

每次都重新加载 `CumSum` 的原始输入。改 `x` 的展平索引 2（`3` 到 `4`），`y` 有 2 项变化。改索引 0（`1` 到 `2`），变化的有 4 项。输入位置和该处的取值都可能影响输出，还得做一组对照，才能分清哪个因素影响更大。

## 思考

在 `test_cumsum_1d_exclusive` 中，若把索引 2 和 0 的初始值设成相同再各跑一次，输出的变化数量会跟着数值走，还是跟着位置走？
