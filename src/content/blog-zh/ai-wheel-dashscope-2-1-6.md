---
title: "dashscope 2.1.6 · SyncTransport.open_stream 增加显式参数 content"
description: "对照 dashscope 的 2.1.5 和 2.1.6 两份 Python 发行文件，SyncTransport.open_stream 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-12-12
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-12-11", "source": "https://pypi.org/project/dashscope/2.1.6/#files", "publisher": "dashscope · PyPI"}
tags: ["AI News", "AI Tooling", "Model APIs"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.1.5 到 2.1.6 的变化

从 2.1.5 升到 2.1.6 时，先看 `dashscope.transport.http.SyncTransport.open_stream` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `content`, `data`, `files`, `max_error_body_bytes`, `follow_redirects`, `auth`

## 对照发行文件

对照对象是 `dashscope-2.1.5-py3-none-any.whl` 与 `dashscope-2.1.6-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "dashscope-2.1.5-py3-none-any.whl" "dashscope.transport.http.SyncTransport.open_stream"
python inspect_ai_wheel.py "dashscope-2.1.6-py3-none-any.whl" "dashscope.transport.http.SyncTransport.open_stream"
```

[PyPI · 2.1.5 · 2026-12-04](https://pypi.org/project/dashscope/2.1.5/#files) · [PyPI · 2.1.6 · 2026-12-11](https://pypi.org/project/dashscope/2.1.6/#files)

## 在项目里做一次回归测试

保留一条在 2.1.5 下通过的 `open_stream` 调用，原样放到 2.1.6 里跑一遍。再按新签名给 `content` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-12/)

## 读后有感

`dashscope.transport.http.SyncTransport.open_stream` 在 2.1.6 新增了 `content`，并给它留了默认值。我的第一条测试会沿用 2.1.5 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `dashscope.transport.http.SyncTransport.open_stream` 的参数？从 2.1.5 升到 2.1.6 后，怎样用一次测试查明 `content` 是否仍由这一层决定？
