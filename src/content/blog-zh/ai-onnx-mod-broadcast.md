---
title: "ONNX Mod：广播"
description: "输出端的独角戏，变动只落在一个位置。ONNX Mod（opset 13，test_mod_broadcast）中，x 展平后下标 15 处的值从 15 改为 16。"
pubDate: 2026-11-29
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

零附近要同时考虑符号与选择的求余约定。

把输入 `x` 展平后，将索引 15 处的值从 `15` 改为 `16`。输出 `z` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `int32` | `[3, 2, 5]` | `0, 1, 2, 3` |
| `y` | `int32` | `[1]` | `7` |

该节点使用默认属性。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_mod_broadcast", 15)
```

## 输出结果

```text
x[flat 15]: 15 -> 16
z: [3, 2, 5] -> [3, 2, 5]
changed = 1
first [1, 1, 0]: 1 -> 2
```

## 换一个输入位置

```python
probe("test_mod_broadcast", 0)
```

```text
x[flat 0]: 0 -> 1
z: [3, 2, 5] -> [3, 2, 5]
changed = 1
first [0, 0, 0]: 0 -> 1
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_mod_broadcast](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_mod_broadcast)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Mod：混合 符号 int32](/zh/blog/ai-onnx-mod-mixed-sign-int32/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感

在 `Mod` 的两次实验里，`changed` 都是 1。改输入索引 15，输出 `[1, 1, 0]` 从 `1` 变为 `2`。改索引 0，变化移到了 `[0, 0, 0]`，从 `0` 变为 `1`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_mod_broadcast` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[1, 1, 0]` 和 `[0, 0, 0]`？
