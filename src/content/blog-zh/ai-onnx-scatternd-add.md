---
title: "ONNX ScatterND：加法"
description: "ONNX ScatterND（opset 18，test_scatternd_add）中，data 展平后下标 32 处的值从 8 改为 9。满场输出，只有一处举手说数值变了。"
pubDate: 2026-03-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

散写可以替换选定切片的全部或部分元素。

把输入 `data` 展平后，将索引 32 处的值从 `8` 改为 `9`。输出 `y` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `data` | `float32` | `[4, 4, 4]` | `1, 2, 3, 4` |
| `indices` | `int64` | `[2, 1]` | `0, 0` |
| `updates` | `float32` | `[2, 4, 4]` | `5, 5, 5, 5` |

模型显式指定的属性为 `{"reduction": "add"}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_scatternd_add", 32)
```

## 输出结果

```text
data[flat 32]: 8 -> 9
y: [4, 4, 4] -> [4, 4, 4]
changed = 1
first [2, 0, 0]: 8 -> 9
```

## 换一个输入位置

```python
probe("test_scatternd_add", 0)
```

```text
data[flat 0]: 1 -> 2
y: [4, 4, 4] -> [4, 4, 4]
changed = 1
first [0, 0, 0]: 7 -> 8
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_scatternd_add](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_scatternd_add)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [2026-03 教程归档](/zh/blog/month/2026-03/)

## 读后有感

在 `ScatterND` 的两次实验里，`changed` 都是 1。改输入索引 32，输出 `[2, 0, 0]` 从 `8` 变为 `9`。改索引 0，变化移到了 `[0, 0, 0]`，从 `7` 变为 `8`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_scatternd_add` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[2, 0, 0]` 和 `[0, 0, 0]`？
