---
title: "anthropic 1.2.0 · Files.list 增加显式参数 ids"
description: "对照 anthropic 的 1.1.0 和 1.2.0 两份 Python 发行文件，Files.list 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/anthropic/1.2.0/#files", "publisher": "anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.1.0 到 1.2.0 的变化

从 1.1.0 升到 1.2.0 时，先看 `anthropic.resources.beta.files.Files.list` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `ids`, `page`
- 旧版单有的形参 · `after_id`, `before_id`

## 对照发行文件

对照对象是 `anthropic-1.1.0-py3-none-any.whl` 与 `anthropic-1.2.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "anthropic-1.1.0-py3-none-any.whl" "anthropic.resources.beta.files.Files.list"
python inspect_ai_wheel.py "anthropic-1.2.0-py3-none-any.whl" "anthropic.resources.beta.files.Files.list"
```

[PyPI · 1.1.0 · 2026-08-26](https://pypi.org/project/anthropic/1.1.0/#files) · [PyPI · 1.2.0 · 2026-08-27](https://pypi.org/project/anthropic/1.2.0/#files)

## 在项目里做一次回归测试

在调用代码里搜索 `after_id`，挑一个具体的值，沿着封装层追到 `list`。在 1.1.0 和 1.2.0 上各跑一次同样的输入，记录两版代码分别在哪一步用到它。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

升级到 `anthropic 1.2.0` 时，我会先在配置字典里找 `after_id`。`anthropic.resources.beta.files.Files.list` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `anthropic.resources.beta.files.Files.list` 的参数？从 1.1.0 升到 1.2.0 后，怎样用一次测试查明 `after_id` 是否仍由这一层决定？
