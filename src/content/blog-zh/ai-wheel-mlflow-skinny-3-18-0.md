---
title: "mlflow-skinny 3.18.0 · mcp_server_api.search_mcp_servers 增加显式参数 request"
description: "对照 mlflow-skinny 的 3.17.2 和 3.18.0 两份 Python 发行文件，mcp_server_api.search_mcp_servers 的定义有变化。下面列出显式形参、必填项与用于复核的文件。"
pubDate: 2026-11-04
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-11-03", "source": "https://pypi.org/project/mlflow-skinny/3.18.0/#files", "publisher": "mlflow-skinny · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 3.17.2 到 3.18.0 的变化

从 3.17.2 升到 3.18.0 时，先看 `mlflow.server.mcp_server_api.search_mcp_servers` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `request`
- 新增无默认值项 · `request`

## 对照发行文件

对照对象是 `mlflow_skinny-3.17.2-py3-none-any.whl` 与 `mlflow_skinny-3.18.0-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "mlflow_skinny-3.17.2-py3-none-any.whl" "mlflow.server.mcp_server_api.search_mcp_servers"
python inspect_ai_wheel.py "mlflow_skinny-3.18.0-py3-none-any.whl" "mlflow.server.mcp_server_api.search_mcp_servers"
```

[PyPI · 3.17.2 · 2026-10-21](https://pypi.org/project/mlflow-skinny/3.17.2/#files) · [PyPI · 3.18.0 · 2026-11-03](https://pypi.org/project/mlflow-skinny/3.18.0/#files)

## 在项目里做一次回归测试

从测试里找一条在 3.17.2 上跑通过的 `search_mcp_servers` 调用。把原参数按 3.18.0 的签名绑定一次，查清 `request` 应该由谁传入。给测试数据补上这个值，再核对实际传参。

[本月 AI 情报](/zh/ai/month/2026-11/)

## 读后有感

我会在 `mlflow.server.mcp_server_api.search_mcp_servers` 的测试里保留一次省略 `request` 的调用。3.17.2 的签名没有要求提供它，3.18.0 却把它列为必填项。再补上一个有意义的值，分别观察参数绑定和函数执行。

## 思考

你的调用方从哪里取得 `request`？如果拿不到这个值，调用 `search_mcp_servers` 的流程应该在哪一步停下来？
