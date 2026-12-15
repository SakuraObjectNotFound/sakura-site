---
title: "label-studio-sdk 2.1.3 · ProjectsClient.create 增加显式参数 annotator_column_access_grant"
description: "按名字传参的朋友，请核对一下通讯录。label-studio-sdk 2.1.2 → 2.1.3，ProjectsClient.create 新增显式参数 annotator_column_access_grant。"
pubDate: 2026-10-30
firstPublished: 2026-12-12
ai: {"kind": "news", "eventDate": "2026-10-29", "source": "https://pypi.org/project/label-studio-sdk/2.1.3/#files", "publisher": "label-studio-sdk · PyPI"}
tags: ["AI News", "AI Tooling", "Data and evaluation"]
featured: false
draft: false
updatedDate: 2026-12-12
---

## 从 2.1.2 到 2.1.3 的变化

从 2.1.2 升到 2.1.3 时，先看 `label_studio_sdk.projects.client.ProjectsClient.create` 的签名。把项目里按名称传入的参数和下面的变化逐一对照。

- 新增形参 · `annotator_column_access_grant`, `annotator_column_access_revoke`, `reviewer_column_access_grant`, `reviewer_column_access_revoke`

## 对照发行文件

对照对象是 `label_studio_sdk-2.1.2-py3-none-any.whl` 与 `label_studio_sdk-2.1.3-py3-none-any.whl`。记录的是这两份发行包中的 Python 源码或元数据。

```shell
python inspect_ai_wheel.py "label_studio_sdk-2.1.2-py3-none-any.whl" "label_studio_sdk.projects.client.ProjectsClient.create"
python inspect_ai_wheel.py "label_studio_sdk-2.1.3-py3-none-any.whl" "label_studio_sdk.projects.client.ProjectsClient.create"
```

[PyPI · 2.1.2 · 2026-09-25](https://pypi.org/project/label-studio-sdk/2.1.2/#files) · [PyPI · 2.1.3 · 2026-10-29](https://pypi.org/project/label-studio-sdk/2.1.3/#files)

## 在项目里做一次回归测试

保留一条在 2.1.2 下通过的 `create` 调用，原样放到 2.1.3 里跑一遍。再按新签名给 `annotator_column_access_grant` 传一个有效值，比较新版两次运行的返回值和副作用。

[本月 AI 情报](/zh/ai/month/2026-10/)

## 读后有感

`label_studio_sdk.projects.client.ProjectsClient.create` 在 2.1.3 新增了 `annotator_column_access_grant`，并给它留了默认值。我的第一条测试会沿用 2.1.2 的调用，第二条才显式传入这个值。这样能把升级本身的影响和启用新选项的影响分开。

## 思考

项目中哪一层组装了传给 `label_studio_sdk.projects.client.ProjectsClient.create` 的参数？从 2.1.2 升到 2.1.3 后，怎样用一次测试查明 `annotator_column_access_grant` 是否仍由这一层决定？
