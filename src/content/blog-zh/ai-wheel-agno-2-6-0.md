---
title: "agno 2.6.0 · ScrapeGraphTools.searchscraper 增加显式参数 query"
description: "对照 agno 的 2.5.17 和 2.6.0 两份 Python 发行文件，ScrapeGraphTools.searchscraper 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-23", "source": "https://pypi.org/project/agno/2.6.0/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.5.17 到 2.6.0 的变化

从 2.5.17 升到 2.6.0 时，先看 `agno.tools.scrapegraph.ScrapeGraphTools.searchscraper` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `query`
- 旧版单有的形参 · `user_prompt`
- 新增无默认值项 · `query`
- 旧版单有的无默认值项 · `user_prompt`

## 对照发行文件

对照对象是 `agno-2.5.17-py3-none-any.whl` 与 `agno-2.6.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "agno-2.5.17-py3-none-any.whl" "agno.tools.scrapegraph.ScrapeGraphTools.searchscraper"
python inspect_ai_wheel.py "agno-2.6.0-py3-none-any.whl" "agno.tools.scrapegraph.ScrapeGraphTools.searchscraper"
```

[PyPI · 2.5.17 · 2026-04-15](https://pypi.org/project/agno/2.5.17/#files) · [PyPI · 2.6.0 · 2026-04-23](https://pypi.org/project/agno/2.6.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 2.5.17 上跑通过的 `searchscraper` 调用。把原参数按 2.6.0 的签名绑定一次，查清 `query` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

`agno.tools.scrapegraph.ScrapeGraphTools.searchscraper` 在 2.6.0 要求提供 `query`，而 2.5.17 里的 `user_prompt` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `agno.tools.scrapegraph.ScrapeGraphTools.searchscraper` 的参数？从 2.5.17 升到 2.6.0 后，怎样用一次测试查明 `query` 是否仍由这一层决定？
