---
title: "crewai 1.15.18 · ConsoleFormatter.handle_mcp_connection_failed 增加显式参数 status_code"
description: "对照 crewai 的 1.15.17 和 1.15.18 两份 Python 发行文件，ConsoleFormatter.handle_mcp_connection_failed 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-28
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-27", "source": "https://pypi.org/project/crewai/1.15.18/#files", "publisher": "crewai · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.15.17 到 1.15.18 的变化

从 1.15.17 升到 1.15.18 时，先看 `crewai.events.utils.console_formatter.ConsoleFormatter.handle_mcp_connection_failed` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `status_code`

## 对照发行文件

对照对象是 `crewai-1.15.17-py3-none-any.whl` 与 `crewai-1.15.18-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "crewai-1.15.17-py3-none-any.whl" "crewai.events.utils.console_formatter.ConsoleFormatter.handle_mcp_connection_failed"
python inspect_ai_wheel.py "crewai-1.15.18-py3-none-any.whl" "crewai.events.utils.console_formatter.ConsoleFormatter.handle_mcp_connection_failed"
```

[PyPI · 1.15.17 · 2026-08-20](https://pypi.org/project/crewai/1.15.17/#files) · [PyPI · 1.15.18 · 2026-08-27](https://pypi.org/project/crewai/1.15.18/#files)

## 在项目里做一次回归测试

保留一条在 1.15.17 下通过的 `handle_mcp_connection_failed` 调用，原样放到 1.15.18 里跑一遍。再按新签名给 `status_code` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

我会在记录里单列 `status_code` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

用 1.15.18 调用 `handle_mcp_connection_failed` 时，省略 `status_code` 会取什么值？你准备拿哪一项结果和 1.15.17 对照？
