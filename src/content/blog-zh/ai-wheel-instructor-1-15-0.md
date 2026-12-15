---
title: "instructor 1.15.0 · diskcache 的依赖声明有变化"
description: "instructor 1.14.5 → 1.15.0，diskcache 的声明从「>=5.6.3」变为「未列入直接依赖」。包管理器有自己的朋友圈，直接依赖只占一层。"
pubDate: 2026-04-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-02", "source": "https://pypi.org/project/instructor/1.15.0/#files", "publisher": "instructor · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.14.5 到 1.15.0 的变化

先在部署用的锁文件里找到 `diskcache`，记下实际锁定的版本，再对照 1.14.5 和 1.15.0 的声明。即使直接依赖里找不到它，其他包也可能把它带进来。

| 发行版本 | diskcache 的声明 |
|---|---|
| 1.14.5 | `>=5.6.3` |
| 1.15.0 | 未列入直接依赖 |

## 对照发行文件

对照对象是 `instructor-1.14.5-py3-none-any.whl` 与 `instructor-1.15.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "instructor-1.14.5-py3-none-any.whl"
python inspect_ai_wheel.py "instructor-1.15.0-py3-none-any.whl"
```

[PyPI · 1.14.5 · 2026-01-29](https://pypi.org/project/instructor/1.14.5/#files) · [PyPI · 1.15.0 · 2026-04-02](https://pypi.org/project/instructor/1.15.0/#files)

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

`instructor 1.15.0` 不再直接列出 `diskcache`。如果应用也在导入这个包，旧环境里一次成功的导入可能会掩盖缺失的声明。我会从干净环境安装一遍再检查。

## 思考

升级到 `instructor 1.15.0` 时，哪个包对 `diskcache` 的版本限制最严？升级后，解析器会选中哪个版本？
