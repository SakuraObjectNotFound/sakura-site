---
title: "pydantic-ai-slim 2.81.0 · Agent.from_file 增加显式参数 capability_namespace"
description: "Agent.from_file 在 pydantic-ai-slim 2.81.0 明列了 capability_namespace，1.107.12 的签名没列这一项。这个名字终于能在签名里点到了。"
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-11", "source": "https://pypi.org/project/pydantic-ai-slim/2.81.0/#files", "publisher": "pydantic-ai-slim · PyPI"}
tags: ["AI News", "AI Tooling", "Prompts and workflows"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.107.12 到 2.81.0 的变化

从 1.107.12 升到 2.81.0 时，先看 `pydantic_ai.agent.Agent.from_file` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `capability_namespace`, `custom_provider_types`, `max_tool_concurrency`

## 对照发行文件

对照对象是 `pydantic_ai_slim-1.107.12-py3-none-any.whl` 与 `pydantic_ai_slim-2.81.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "pydantic_ai_slim-1.107.12-py3-none-any.whl" "pydantic_ai.agent.Agent.from_file"
python inspect_ai_wheel.py "pydantic_ai_slim-2.81.0-py3-none-any.whl" "pydantic_ai.agent.Agent.from_file"
```

[PyPI · 1.107.12 · 2026-12-09](https://pypi.org/project/pydantic-ai-slim/1.107.12/#files) · [PyPI · 2.81.0 · 2026-12-11](https://pypi.org/project/pydantic-ai-slim/2.81.0/#files)

## 在项目里做一次回归测试

保留一条在 1.107.12 下通过的 `from_file` 调用，原样放到 2.81.0 里跑一遍。再按新签名给 `capability_namespace` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

`pydantic_ai.agent.Agent.from_file` 在 2.81.0 新增了 `capability_namespace`，并给它留了默认值。我的第一条测试会沿用 1.107.12 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `pydantic_ai.agent.Agent.from_file` 的参数？从 1.107.12 升到 2.81.0 后，怎样用一次测试查明 `capability_namespace` 是否仍由这一层决定？
