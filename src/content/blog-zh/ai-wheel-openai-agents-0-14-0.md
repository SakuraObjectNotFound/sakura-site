---
title: "openai-agents 0.14.0 · run_loop.get_new_response 增加显式参数 bindings"
description: "对照 openai-agents 的 0.13.6 和 0.14.0 两份 Python 发行文件，run_loop.get_new_response 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-04-16
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-15", "source": "https://pypi.org/project/openai-agents/0.14.0/#files", "publisher": "openai-agents · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.13.6 到 0.14.0 的变化

从 0.13.6 升到 0.14.0 时，先看 `agents.run_internal.run_loop.get_new_response` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `bindings`, `prompt_cache_key_resolver`
- 旧版单有的形参 · `agent`
- 新增无默认值项 · `bindings`
- 旧版单有的无默认值项 · `agent`

## 对照发行文件

对照对象是 `openai_agents-0.13.6-py3-none-any.whl` 与 `openai_agents-0.14.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

从两个版本的文件页取得上述 wheel，把[只读检查脚本](/labs/inspect_ai_wheel.py)放到同一目录，在 Python 3.10 或更高版本运行下面两行。脚本直接读取压缩包。

```shell
python inspect_ai_wheel.py "openai_agents-0.13.6-py3-none-any.whl" "agents.run_internal.run_loop.get_new_response"
python inspect_ai_wheel.py "openai_agents-0.14.0-py3-none-any.whl" "agents.run_internal.run_loop.get_new_response"
```

[PyPI · 0.13.6 · 2026-04-09](https://pypi.org/project/openai-agents/0.13.6/#files) · [PyPI · 0.14.0 · 2026-04-15](https://pypi.org/project/openai-agents/0.14.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.13.6 上跑通过的 `get_new_response` 调用。把原参数按 0.14.0 的签名绑定一次，查清 `bindings` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

我会在记录里单列 `bindings` 是否出现在调用处。源码签名只能说明这一层的声明情况；装饰器、包装层与运行时默认值需要应用自己的样例来确认。

## 思考

你的调用方从哪里取得 `bindings`？如果拿不到这个值，调用 `get_new_response` 的流程应该在哪一步停下来？
