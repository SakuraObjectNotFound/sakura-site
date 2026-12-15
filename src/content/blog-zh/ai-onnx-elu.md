---
title: "ONNX Elu：ELU 激活的单点扰动"
description: "改一个，动一个。可它们的下标也一样吗？在 ONNX Elu 的 test_elu 样例里，x 展平后下标 30 处的值从 0.1549474 改为 1.154947，其余输入不动。"
pubDate: 2026-07-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

零的两侧落在激活曲线的不同分支。

把输入 `x` 展平后，将索引 30 处的值从 `0.1549474` 改为 `1.154947`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[3, 4, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

模型显式指定的属性为 `{"alpha": 2.0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_elu", 30)
```

## 输出结果

```text
x[flat 30]: 0.1549474 -> 1.154947
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [1, 2, 0]: 0.1549474 -> 1.154947
```

## 换一个输入位置

```python
probe("test_elu", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [3, 4, 5] -> [3, 4, 5]
changed = 1
first [0, 0, 0]: 1.764052 -> 2.764052
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_elu](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_elu)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Elu：默认参数](/zh/blog/ai-onnx-elu-default/)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

在 `Elu` 的两次实验里，`changed` 都是 1。改输入索引 30，输出 `[1, 2, 0]` 从 `0.1549474` 变为 `1.154947`。改索引 0，变化移到了 `[0, 0, 0]`，从 `1.764052` 变为 `2.764052`。只检查变化数量，坐标写错了也察觉不到。

对照 [`test_elu_default`](/zh/blog/ai-onnx-elu-default/) 时，我会先核对 `alpha`。本例中这一项为 `2.0`，对照例省略了这一项。把两次运行的输出形状和数值分开比较，才看得出这个选项在哪一步起作用。

## 思考

给 `test_elu` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 2, 0]` 和 `[0, 0, 0]`？
