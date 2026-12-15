---
title: "ONNX GlobalMaxPool：全局最大池化的单点扰动"
description: "在 ONNX GlobalMaxPool 的 test_globalmaxpool 样例里，x 展平后下标 37 处的值从 1.20238 改为 2.20238，其余输入不动。把两份输出叠起来，容差之外只亮一个点。"
pubDate: 2026-04-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

未取到最大值的位置即便变化，通道最大值也可能保持不动。

把输入 `x` 展平后，将索引 37 处的值从 `1.20238` 改为 `2.20238`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[1, 3, 5, 5]` | `1.764052, 0.4001572, 0.978738, 2.240893` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_globalmaxpool", 37)
```

## 输出结果

```text
x[flat 37]: 1.20238 -> 2.20238
y: [1, 3, 1, 1] -> [1, 3, 1, 1]
changed = 1
first [0, 1, 0, 0]: 1.950775 -> 2.20238
```

## 换一个输入位置

```python
probe("test_globalmaxpool", 0)
```

```text
x[flat 0]: 1.764052 -> 2.764052
y: [1, 3, 1, 1] -> [1, 3, 1, 1]
changed = 1
first [0, 0, 0, 0]: 2.269755 -> 2.764052
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_globalmaxpool](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_globalmaxpool)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX GlobalMaxPool：固定样本](/zh/blog/ai-onnx-globalmaxpool-precomputed/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

在 `GlobalMaxPool` 的两次实验里，`changed` 都是 1。改输入索引 37，输出 `[0, 1, 0, 0]` 从 `1.950775` 变为 `2.20238`。改索引 0，变化移到了 `[0, 0, 0, 0]`，从 `2.269755` 变为 `2.764052`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_globalmaxpool` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[0, 1, 0, 0]` 和 `[0, 0, 0, 0]`？
