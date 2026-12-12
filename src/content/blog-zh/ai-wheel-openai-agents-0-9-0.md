---
title: "openai-agents 0.9.0 · tool.function_tool 增加显式参数 timeout"
description: "对照 openai-agents 的 0.8.4 和 0.9.0 两份 Python 发行文件，tool.function_tool 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-02-14
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-02-13", "source": "https://pypi.org/project/openai-agents/0.9.0/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.8.4 到 0.9.0 的变化

从 0.8.4 升到 0.9.0 时，先看 `agents.tool.function_tool` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `timeout`, `timeout_behavior`, `timeout_error_function`

## 对照发行文件

对照对象是 `openai_agents-0.8.4-py3-none-any.whl` 与 `openai_agents-0.9.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openai_agents-0.8.4-py3-none-any.whl" "agents.tool.function_tool"
python inspect_ai_wheel.py "openai_agents-0.9.0-py3-none-any.whl" "agents.tool.function_tool"
```

[PyPI · 0.8.4 · 2026-02-11](https://pypi.org/project/openai-agents/0.8.4/#files) · [PyPI · 0.9.0 · 2026-02-13](https://pypi.org/project/openai-agents/0.9.0/#files)

## 在项目里做一次回归测试

保留一条在 0.8.4 下通过的 `function_tool` 调用，原样放到 0.9.0 里跑一遍。再按新签名给 `timeout` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-02/)

## 读后有感

`agents.tool.function_tool` 在 0.9.0 新增了 `timeout`，并给它留了默认值。我的第一条测试会沿用 0.8.4 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `agents.tool.function_tool` 的参数？从 0.8.4 升到 0.9.0 后，怎样用一次测试查明 `timeout` 是否仍由这一层决定？
