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

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "agno-2.6.18-py3-none-any.whl" "agno.os.routers.agents.router.agent_continue_response_streamer"
python inspect_ai_wheel.py "agno-2.6.19-py3-none-any.whl" "agno.os.routers.agents.router.agent_continue_response_streamer"
```

[PyPI · 2.6.18 · 2026-06-18](https://pypi.org/project/agno/2.6.18/#files) · [PyPI · 2.6.19 · 2026-06-23](https://pypi.org/project/agno/2.6.19/#files)

## 在项目里做一次回归测试

保留一条在 2.6.18 下通过的 `agent_continue_response_streamer` 调用，原样放到 2.6.19 里跑一遍。再按新签名给 `input` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-06/)

## 读后有感

我会在记录里单列 `input` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 2.6.19 调用 `agent_continue_response_streamer` 时，省略 `input` 会取什么值？你准备拿哪一项结果和 2.6.18 对照？
