---
title: "mlx-vlm 0.4.1 · server.responses_endpoint 增加显式参数 openai_request"
description: "代码评审里的一道眼力题，哪一项刚有了名牌？server.responses_endpoint 在 mlx-vlm 0.4.1 明列了 openai_request，0.4.0 的签名没列这一项。"
pubDate: 2026-03-22
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-03-21", "source": "https://pypi.org/project/mlx-vlm/0.4.1/#files", "publisher": "mlx-vlm · PyPI"}
tags: ["AI News", "AI Tooling", "Training and inference"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 0.4.0 到 0.4.1 的变化

从 0.4.0 升到 0.4.1 时，先看 `mlx_vlm.server.responses_endpoint` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `openai_request`
- 旧版单有的形参 · `request`
- 新增无默认值项 · `openai_request`
- 旧版单有的无默认值项 · `request`

## 对照发行文件

对照对象是 `mlx_vlm-0.4.0-py3-none-any.whl` 与 `mlx_vlm-0.4.1-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "mlx_vlm-0.4.0-py3-none-any.whl" "mlx_vlm.server.responses_endpoint"
python inspect_ai_wheel.py "mlx_vlm-0.4.1-py3-none-any.whl" "mlx_vlm.server.responses_endpoint"
```

[PyPI · 0.4.0 · 2026-03-07](https://pypi.org/project/mlx-vlm/0.4.0/#files) · [PyPI · 0.4.1 · 2026-03-21](https://pypi.org/project/mlx-vlm/0.4.1/#files)

## 在项目里做一次回归测试

从测试里找一条在 0.4.0 上跑通过的 `responses_endpoint` 调用。把原参数按 0.4.1 的签名绑定一次，查清 `openai_request` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-03/)

## 读后有感

`mlx_vlm.server.responses_endpoint` 在 0.4.1 要求提供 `openai_request`，而 0.4.0 里的 `request` 已经从具名参数中消失。我会先追查旧值从哪儿来，再确认它能否拿来填新参数。只改名字可能把另一种数据送进函数。

## 思考

项目中哪一层组装了传给 `mlx_vlm.server.responses_endpoint` 的参数？从 0.4.0 升到 0.4.1 后，怎样用一次测试查明 `openai_request` 是否仍由这一层决定？
