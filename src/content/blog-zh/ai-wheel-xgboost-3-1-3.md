---
title: "xgboost 3.1.3 · nvidia-nccl-cu12 的依赖声明有变化"
description: "名字眼熟也得看小字，版本条件就藏在后面。xgboost 3.1.2 → 3.1.3，nvidia-nccl-cu12 的声明从「 if platform_system == \"Linux\" and platform_machine != \"aarch64\"」变为「 if platform_system == \"Linux\"」。"
pubDate: 2026-01-11
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-01-10", "source": "https://pypi.org/project/xgboost/3.1.3/#files", "publisher": "xgboost · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.1.2 到 3.1.3 的变化

先在部署用的锁文件里找到 `nvidia-nccl-cu12`，记下实际锁定的版本，再对照 3.1.2 和 3.1.3 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | nvidia-nccl-cu12 的声明 |
|---|---|
| 3.1.2 | ` if platform_system == "Linux" and platform_machine != "aarch64"` |
| 3.1.3 | ` if platform_system == "Linux"` |

## 对照发行文件

对照对象是 `xgboost-3.1.2-py3-none-macosx_12_0_arm64.whl` 与 `xgboost-3.1.3-py3-none-macosx_12_0_arm64.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "xgboost-3.1.2-py3-none-macosx_12_0_arm64.whl"
python inspect_ai_wheel.py "xgboost-3.1.3-py3-none-macosx_12_0_arm64.whl"
```

[PyPI · 3.1.2 · 2025-11-20](https://pypi.org/project/xgboost/3.1.2/#files) · [PyPI · 3.1.3 · 2026-01-10](https://pypi.org/project/xgboost/3.1.3/#files)

[本月 AI 情报](/zh/ai/month/2026-01/)

## 读后有感

我会先查部署机器的架构。在 Linux aarch64 上，3.1.2 的条件会排除这项依赖，3.1.3 的条件只判断系统名。用同一份依赖清单分别在 Linux x86_64 和 aarch64 上解析，差异就容易定位了。

## 思考

若开发机用 macOS，部署机器用 Linux aarch64，两边对这两条环境标记的判断分别是什么？
