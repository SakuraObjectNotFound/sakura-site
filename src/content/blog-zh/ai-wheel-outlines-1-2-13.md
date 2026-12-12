---
title: "outlines 1.2.13 · dottxt.from_dottxt 增加显式参数 model"
description: "对照 outlines 的 1.2.12 和 1.2.13 两份 Python 发行文件，dottxt.from_dottxt 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-05-05
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-04", "source": "https://pypi.org/project/outlines/1.2.13/#files", "publisher": "outlines · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.2.12 到 1.2.13 的变化

从 1.2.12 升到 1.2.13 时，先看 `outlines.models.dottxt.from_dottxt` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `model`
- 旧版单有的形参 · `model_name`, `model_revision`

## 对照发行文件

对照对象是 `outlines-1.2.12-py3-none-any.whl` 与 `outlines-1.2.13-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "outlines-1.2.12-py3-none-any.whl" "outlines.models.dottxt.from_dottxt"
python inspect_ai_wheel.py "outlines-1.2.13-py3-none-any.whl" "outlines.models.dottxt.from_dottxt"
```

[PyPI · 1.2.12 · 2026-03-03](https://pypi.org/project/outlines/1.2.12/#files) · [PyPI · 1.2.13 · 2026-05-04](https://pypi.org/project/outlines/1.2.13/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `model_name`，挑一个具体的值，沿着封装层追到 `from_dottxt`。在 1.2.12 和 1.2.13 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

升级到 `outlines 1.2.13` 时，我会先在配置字典里找 `model_name`。`outlines.models.dottxt.from_dottxt` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `outlines.models.dottxt.from_dottxt` 的参数？从 1.2.12 升到 1.2.13 后，怎样用一次测试查明 `model_name` 是否仍由这一层决定？
