---
title: "openrouter 1.3.106 · PrivateProviders.create 移除显式参数 data_policy"
description: "对照 openrouter 的 1.3.105 和 1.3.106 两份 Python 发行文件，PrivateProviders.create 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-01
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-31", "source": "https://pypi.org/project/openrouter/1.3.106/#files", "publisher": "openrouter · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 1.3.105 到 1.3.106 的变化

从 1.3.105 升到 1.3.106 时，先看 `openrouter.private_providers.PrivateProviders.create` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `data_policy`

## 对照发行文件

对照对象是 `openrouter-1.3.105-py3-none-any.whl` 与 `openrouter-1.3.106-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openrouter-1.3.105-py3-none-any.whl" "openrouter.private_providers.PrivateProviders.create"
python inspect_ai_wheel.py "openrouter-1.3.106-py3-none-any.whl" "openrouter.private_providers.PrivateProviders.create"
```

[PyPI · 1.3.105 · 2026-10-30](https://pypi.org/project/openrouter/1.3.105/#files) · [PyPI · 1.3.106 · 2026-10-31](https://pypi.org/project/openrouter/1.3.106/#files)

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

升级到 `openrouter 1.3.106` 时，我会先在配置字典里找 `data_policy`。`openrouter.private_providers.PrivateProviders.create` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

在 1.3.106 里重放一次 `create` 调用，参数 `data_policy` 最终去了哪里？把外层封装也一起查一遍。
