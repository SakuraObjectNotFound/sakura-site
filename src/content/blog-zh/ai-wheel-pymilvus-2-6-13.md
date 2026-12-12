---
title: "pymilvus 2.6.13 · decorators.deprecated 增加显式参数 api_name"
description: "对照 pymilvus 的 2.6.12 和 2.6.13 两份 Python 发行文件，decorators.deprecated 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-05-08
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-05-07", "source": "https://pypi.org/project/pymilvus/2.6.13/#files", "publisher": "pymilvus · PyPI"}
tags: ["AI News", "AI Tooling", "Search and indexing"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.6.12 到 2.6.13 的变化

从 2.6.12 升到 2.6.13 时，先看 `pymilvus.decorators.deprecated` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `api_name`, `replacement`, `reason`
- 旧版单有的形参 · `func`
- 旧版单有的无默认值项 · `func`

## 对照发行文件

对照对象是 `pymilvus-2.6.12-py3-none-any.whl` 与 `pymilvus-2.6.13-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "pymilvus-2.6.12-py3-none-any.whl" "pymilvus.decorators.deprecated"
python inspect_ai_wheel.py "pymilvus-2.6.13-py3-none-any.whl" "pymilvus.decorators.deprecated"
```

[PyPI · 2.6.12 · 2026-04-09](https://pypi.org/project/pymilvus/2.6.12/#files) · [PyPI · 2.6.13 · 2026-05-07](https://pypi.org/project/pymilvus/2.6.13/#files)

[本月 AI 情报](/zh/ai/month/2026-05/)

## 读后有感

升级到 `pymilvus 2.6.13` 时，我会先在配置字典里找 `func`。`pymilvus.decorators.deprecated` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `pymilvus.decorators.deprecated` 的参数？从 2.6.12 升到 2.6.13 后，怎样用一次测试查明 `func` 是否仍由这一层决定？
