---
title: "ONNX Mod：混合 符号 float32"
description: "在 ONNX Mod 的 test_mod_mixed_sign_float32 样例里，x 展平后下标 3 处的值从 4.3 改为 5.3，其余输入不动。先猜变化会传多远。揭晓答案，输出只动了一处。"
pubDate: 2026-12-02
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["AI Engineering", "ONNX", "Model Testing"]
featured: false
draft: false
---

零附近要同时考虑符号与选择的求余约定。

把输入 `x` 展平后，将索引 3 处的值从 `4.3` 改为 `5.3`。输出 `z` 有 1 个位置的数值发生变化。

## 输入数据与算子属性
| 输入名 | 类型 | 形状 | 前几个值 |
|---|---|---|---|
| `x` | `float32` | `[6]` | `-4.3, 7.2, 5, 4.3` |
| `y` | `float32` | `[6]` | `2.1, -3.4, 8, -2.1` |

模型显式指定的属性为 `{"fmod": 1}`。

## 运行实验
```shell
python -m pip install onnx==1.18.0 numpy==2.2.6 protobuf==5.29.5
```

```python
from onnx_lab import probe

probe("test_mod_mixed_sign_float32", 3)
```

## 输出结果

```text
x[flat 3]: 4.3 -> 5.3
z: [6] -> [6]
changed = 1
first [3]: 0.1000004 -> 1.1
```

## 换一个输入位置

```python
probe("test_mod_mixed_sign_float32", 0)
```

```text
x[flat 0]: -4.3 -> -3.3
z: [6] -> [6]
changed = 1
first [0]: -0.1000004 -> -1.2
```

## 资料与延伸阅读
- [2025-05-12 · ONNX 1.18.0 · test_mod_mixed_sign_float32](https://github.com/onnx/onnx/tree/v1.18.0/onnx/backend/test/data/node/test_mod_mixed_sign_float32)
- [2025-05-12 · ONNX 1.18.0](https://github.com/onnx/onnx/releases/tag/v1.18.0)
- [ONNX Mod：广播](/zh/blog/ai-onnx-mod-broadcast/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

在 `Mod` 的两次实验里，`changed` 都是 1。改输入索引 3，输出 `[3]` 从 `0.1000004` 变为 `1.1`。改索引 0，变化移到了 `[0]`，从 `-0.1000004` 变为 `-1.2`。只检查变化数量，坐标写错了也察觉不到。

## 思考

给 `test_mod_mixed_sign_float32` 写测试时，如果两个位置的结果恰好对调，只检查变化数量会漏掉什么？怎样同时验证 `[3]` 和 `[0]`？
