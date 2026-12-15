---
title: "openrouter 0.8.1 · Credits.create_coinbase_charge 移除显式参数 security"
description: "参数表上空了个座，往调用处找找线索。openrouter 0.8.0 → 0.8.1，Credits.create_coinbase_charge 不再显式列出 security。"
pubDate: 2026-04-03
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-04-02", "source": "https://pypi.org/project/openrouter/0.8.1/#files", "publisher": "openrouter · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.8.0 到 0.8.1 的变化

从 0.8.0 升到 0.8.1 时，先看 `openrouter.credits.Credits.create_coinbase_charge` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 旧版单有的形参 · `security`, `amount`, `sender`, `chain_id`
- 旧版单有的无默认值项 · `security`, `amount`, `sender`, `chain_id`

## 对照发行文件

对照对象是 `openrouter-0.8.0-py3-none-any.whl` 与 `openrouter-0.8.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "openrouter-0.8.0-py3-none-any.whl" "openrouter.credits.Credits.create_coinbase_charge"
python inspect_ai_wheel.py "openrouter-0.8.1-py3-none-any.whl" "openrouter.credits.Credits.create_coinbase_charge"
```

[PyPI · 0.8.0 · 2026-03-27](https://pypi.org/project/openrouter/0.8.0/#files) · [PyPI · 0.8.1 · 2026-04-02](https://pypi.org/project/openrouter/0.8.1/#files)

[本月 AI 情报](/zh/ai/month/2026-04/)

## 读后有感

升级到 `openrouter 0.8.1` 时，我会先在配置字典里找 `security`。`openrouter.credits.Credits.create_coinbase_charge` 已经不再显式声明它，代码里用 `**options` 转交参数的地方，搜索函数名时很容易漏掉。

## 思考

项目中哪一层组装了传给 `openrouter.credits.Credits.create_coinbase_charge` 的参数？从 0.8.0 升到 0.8.1 后，怎样用一次测试查明 `security` 是否仍由这一层决定？
