---
title: "gradio-client 2.6.1 · utils.stream_sse_v1plus 增加显式参数 pending_lock"
description: "对照 gradio-client 的 2.6.0 和 2.6.1 两份 Python 发行文件，utils.stream_sse_v1plus 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-08-25
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-08-24", "source": "https://pypi.org/project/gradio-client/2.6.1/#files", "publisher": "gradio-client · PyPI"}
tags: ["AI News", "AI Tooling", "Documents, speech and images"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.6.0 到 2.6.1 的变化

从 2.6.0 升到 2.6.1 时，先看 `gradio_client.utils.stream_sse_v1plus` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `pending_lock`
- 新增无默认值项 · `pending_lock`

## 对照发行文件

对照对象是 `gradio_client-2.6.0-py3-none-any.whl` 与 `gradio_client-2.6.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "gradio_client-2.6.0-py3-none-any.whl" "gradio_client.utils.stream_sse_v1plus"
python inspect_ai_wheel.py "gradio_client-2.6.1-py3-none-any.whl" "gradio_client.utils.stream_sse_v1plus"
```

[PyPI · 2.6.0 · 2026-07-29](https://pypi.org/project/gradio-client/2.6.0/#files) · [PyPI · 2.6.1 · 2026-08-24](https://pypi.org/project/gradio-client/2.6.1/#files)

## 在项目里做一次回归测试

从测试里找一条在 2.6.0 上跑通过的 `stream_sse_v1plus` 调用。把原参数按 2.6.1 的签名绑定一次，查清 `pending_lock` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-08/)

## 读后有感

我会在 `gradio_client.utils.stream_sse_v1plus` 的测试里保留一次省略 `pending_lock` 的调用。2.6.0 的签名没有要求提供它，2.6.1 却把它列为必填项。再补上一个有意义的值，分别观察参数绑定和函数执行。

## 思考

你的调用方从哪里取得 `pending_lock`？如果拿不到这个值，调用 `stream_sse_v1plus` 的流程应该在哪一步停下来？
