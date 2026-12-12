---
title: "optax 0.2.7 · chex 的依赖声明有变化"
description: "对照 optax 0.2.6 与 0.2.7 的发行元数据，检查 chex 如何影响环境复现。两份 wheel 的文件名和复核步骤随文列出。"
pubDate: 2026-02-06
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-05", "source": "https://pypi.org/project/optax/0.2.7/#files", "publisher": "optax · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.2.6 到 0.2.7 的变化

先在部署用的锁文件里找到 `chex`，记下实际锁定的版本，再对照 0.2.6 和 0.2.7 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | chex 的声明 |
|---|---|
| 0.2.6 | `>=0.1.87` |
| 0.2.7 | 未列入直接依赖 |

## 对照发行文件

对照对象是 `optax-0.2.6-py3-none-any.whl` 与 `optax-0.2.7-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "optax-0.2.6-py3-none-any.whl"
python inspect_ai_wheel.py "optax-0.2.7-py3-none-any.whl"
```

[PyPI · 0.2.6 · 2025-09-15](https://pypi.org/project/optax/0.2.6/#files) · [PyPI · 0.2.7 · 2026-02-05](https://pypi.org/project/optax/0.2.7/#files)

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`optax 0.2.7` 不再直接列出 `chex`。如果应用也在导入这个包，旧环境里一次成功的导入可能会掩盖缺失的声明。我会从干净环境安装一遍再检查。

## 思考

升级到 `optax 0.2.7` 时，哪个包对 `chex` 的版本限制最严？升级后，解析器会选中哪个版本？
