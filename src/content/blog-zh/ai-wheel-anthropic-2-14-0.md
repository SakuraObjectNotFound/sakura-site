---
title: "anthropic 2.14.0 · AsyncUserProfilesWithStreamingResponse.providers 的新定义"
description: "逐项比对 anthropic 2.13.0 与 2.14.0 的 Python 源文件，本次记录定位到 AsyncUserProfilesWithStreamingResponse.providers。可以用两份原始 wheel 核对定义的位置与参数。"
pubDate: 2026-11-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-24", "source": "https://pypi.org/project/anthropic/2.14.0/#files", "publisher": "anthropic · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.13.0 到 2.14.0 的变化

在扫描到的源码中，`anthropic.resources.beta.user_profiles.user_profiles.AsyncUserProfilesWithStreamingResponse.providers` 的定义出现于 2.14.0，另一份 wheel 中同一路径没有对应定义。

该定义没有声明除实例或类以外的具名参数。

## 对照发行文件

对照对象是 `anthropic-2.13.0-py3-none-any.whl` 与 `anthropic-2.14.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "anthropic-2.13.0-py3-none-any.whl" "anthropic.resources.beta.user_profiles.user_profiles.AsyncUserProfilesWithStreamingResponse.providers"
python inspect_ai_wheel.py "anthropic-2.14.0-py3-none-any.whl" "anthropic.resources.beta.user_profiles.user_profiles.AsyncUserProfilesWithStreamingResponse.providers"
```

[PyPI · 2.13.0 · 2026-11-23](https://pypi.org/project/anthropic/2.13.0/#files) · [PyPI · 2.14.0 · 2026-11-24](https://pypi.org/project/anthropic/2.14.0/#files)

## 在项目里做一次回归测试

分别在两个版本的环境里，沿着项目实际使用的导入路径查找 `providers`。先记下两边能找到什么对象。能找到时，再核对签名，用本地样本试一次调用。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

在 2.14.0 的源码里，`anthropic.resources.beta.user_profiles.user_profiles.AsyncUserProfilesWithStreamingResponse.providers` 是同步定义。2.13.0 的同一路径查不到它。我会用项目原有的导入语句再试一次，看看公开入口有没有把调用转到别处。

## 思考

假如项目要同时支持 2.13.0 和 2.14.0，你会在哪一步检查 `providers` 是否可用？
