---
title: "ONNX Celu：CELU 激活的单点扰动"
description: "输出端只留下一枚超过容差的脚印。在 ONNX Celu 的 test_celu 样例里，X 展平后下标 13 处的值从 0.01665257 改为 1.016653，其余输入不动。"
pubDate: 2026-07-10
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

负半轴使用由 alpha 控制的指数分支。

把输入 `X` 展平后，将索引 13 处的值从 `0.01665257` 改为 `1.016653`。输出 `Y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `X` | `float32` | `[3, 3, 3, 1]` | `0.8439683, 0.5665144, 0.05836735, 0.02916367` |

模型显式指定的属性为 `{"alpha": 2.0}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_celu", 13)
```

## 输出结果

```text
X[flat 13]: 0.01665257 -> 1.016653
Y: [3, 3, 3, 1] -> [3, 3, 3, 1]
changed = 1
first [1, 1, 1, 0]: 0.01665257 -> 1.016653
```

## 换一个输入位置

```python
probe("test_celu", 0)
```

```text
X[flat 0]: 0.8439683 -> 1.843968
Y: [3, 3, 3, 1] -> [3, 3, 3, 1]
changed = 1
first [0, 0, 0, 0]: 0.8439683 -> 1.843968
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_celu](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_celu)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-07 教程归档](/zh/blog/month/2026-07/)

## 读后有感

在 `Celu` 的两次实验里，`changed` 都是 1。改输入索引 13，输出 `[1, 1, 1, 0]` 从 `0.01665257` 变为 `1.016653`。改索引 0，变化移到了 `[0, 0, 0, 0]`，从 `0.8439683` 变为 `1.843968`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_celu` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 1, 1, 0]` 和 `[0, 0, 0, 0]`？
