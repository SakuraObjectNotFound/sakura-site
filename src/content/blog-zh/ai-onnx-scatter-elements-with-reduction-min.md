---
title: "ONNX ScatterElements：使用最小值归约"
description: "输入换了个数，输出也恰好只换了一个。巧合吗？ONNX ScatterElements（opset 18，test_scatter_elements_with_reduction_min）中，data 展平后下标 2 处的值从 3 改为 4。"
pubDate: 2026-06-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

索引指向的位置可能覆盖底层张量中刚改过的值。

把输入 `data` 展平后，将索引 2 处的值从 `3` 改为 `4`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[1, 5]` | `1, 2, 3, 4` |
| `indices` | `int64` | `[1, 2]` | `1, 1` |
| `updates` | `float32` | `[1, 2]` | `1.1, 2.1` |

模型显式指定的属性为 `{"axis": 1, "reduction": "min"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_scatter_elements_with_reduction_min", 2)
```

## 输出结果

```text
data[flat 2]: 3 -> 4
y: [1, 5] -> [1, 5]
changed = 1
first [0, 2]: 3 -> 4
```

## 换一个输入位置

```python
probe("test_scatter_elements_with_reduction_min", 0)
```

```text
data[flat 0]: 1 -> 2
y: [1, 5] -> [1, 5]
changed = 1
first [0, 0]: 1 -> 2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_scatter_elements_with_reduction_min](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_scatter_elements_with_reduction_min)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX ScatterElements：不含 轴](/zh/blog/ai-onnx-scatter-elements-without-axis/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

在 `ScatterElements` 的两次实验里，`changed` 都是 1。改输入索引 2，输出 `[0, 2]` 从 `3` 变为 `4`。改索引 0，变化移到了 `[0, 0]`，从 `1` 变为 `2`。只检查变化数量，坐标写错了也察觉不到。

对照 [`test_scatter_elements_with_axis`](/zh/blog/ai-onnx-scatter-elements-with-axis/) 时，我会先核对 `reduction`。本例中这一项为 `"min"`，对照例省略了这一项。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

给 `test_scatter_elements_with_reduction_min` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[0, 2]` 和 `[0, 0]`？
