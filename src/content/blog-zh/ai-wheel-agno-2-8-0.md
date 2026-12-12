---
title: "agno 2.8.0 · GoogleCalendarTools.list_events 增加显式参数 end_date"
description: "对照 agno 的 2.7.4 和 2.8.0 两份 Python 发行文件，GoogleCalendarTools.list_events 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-07-21
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-07-20", "source": "https://pypi.org/project/agno/2.8.0/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.7.4 到 2.8.0 的变化

从 2.7.4 升到 2.8.0 时，先看 `agno.tools.google.calendar.GoogleCalendarTools.list_events` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `end_date`, `page_token`

## 对照发行文件

对照对象是 `agno-2.7.4-py3-none-any.whl` 与 `agno-2.8.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "agno-2.7.4-py3-none-any.whl" "agno.tools.google.calendar.GoogleCalendarTools.list_events"
python inspect_ai_wheel.py "agno-2.8.0-py3-none-any.whl" "agno.tools.google.calendar.GoogleCalendarTools.list_events"
```

[PyPI · 2.7.4 · 2026-07-17](https://pypi.org/project/agno/2.7.4/#files) · [PyPI · 2.8.0 · 2026-07-20](https://pypi.org/project/agno/2.8.0/#files)

## 在项目里做一次回归测试

保留一条在 2.7.4 下通过的 `list_events` 调用，原样放到 2.8.0 里跑一遍。再按新签名给 `end_date` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-07/)

## 读后有感

`agno.tools.google.calendar.GoogleCalendarTools.list_events` 在 2.8.0 新增了 `end_date`，并给它留了默认值。我的第一条测试会沿用 2.7.4 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `agno.tools.google.calendar.GoogleCalendarTools.list_events` 的参数？从 2.7.4 升到 2.8.0 后，怎样用一次测试查明 `end_date` 是否仍由这一层决定？
