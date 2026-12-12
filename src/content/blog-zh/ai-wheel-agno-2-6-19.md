---
title: "agno 2.6.19 · router.agent_continue_response_streamer 增加显式参数 input"
description: "对照 agno 的 2.6.18 和 2.6.19 两份 Python 发行文件，router.agent_continue_response_streamer 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-06-24
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-06-23", "source": "https://pypi.org/project/agno/2.6.19/#files", "publisher": "agno · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.6.18 到 2.6.19 的变化

从 2.6.18 升到 2.6.19 时，先看 `agno.os.routers.agents.router.agent_continue_response_streamer` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `input`, `continue_from`, `fork`, `regenerate`, `replace_original`, `additional_instructions`

## 对照发行文件

对照对象是 `agno-2.6.18-py3-none-any.whl` 与 `agno-2.6.19-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "agno-2.6.18-py3-none-any.whl" "agno.os.routers.agents.router.agent_continue_response_streamer"
python inspect_ai_wheel.py "agno-2.6.19-py3-none-any.whl" "agno.os.routers.agents.router.agent_continue_response_streamer"
```

[PyPI · 2.6.18 · 2026-06-18](https://pypi.org/project/agno/2.6.18/#files) · [PyPI · 2.6.19 · 2026-06-23](https://pypi.org/project/agno/2.6.19/#files)

## 在项目里做一次回归测试

保留一条在 2.6.18 下通过的 `agent_continue_response_streamer` 调用，原样放到 2.6.19 里跑一遍。再按新签名给 `input` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

`agno.os.routers.agents.router.agent_continue_response_streamer` 在 2.6.19 新增了 `input`，并给它留了默认值。我的第一条测试会沿用 2.6.18 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `agno.os.routers.agents.router.agent_continue_response_streamer` 的参数？从 2.6.18 升到 2.6.19 后，怎样用一次测试查明 `input` 是否仍由这一层决定？
