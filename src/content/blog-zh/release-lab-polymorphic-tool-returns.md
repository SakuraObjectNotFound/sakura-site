---
title: "两种返回类型，共用一组反序列化验收用例"
description: "LangChain4j 1.14.0 增加对多态返回值和工具参数的支持。Java 端有两个子类，并不能单独证明调用方能把两类响应区分开。"
pubDate: 2026-05-01
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
---

LangChain4j 1.14.0 增加对多态返回值和工具参数的支持。Java 端有两个子类，并不能单独证明调用方能把两类响应区分开。 [langchain4j/langchain4j 1.14.0 · 2026-04-30](https://github.com/langchain4j/langchain4j/releases/tag/1.14.0)

## 在项目里验证

在自己的序列化约定中给配送和自提分别约定 kind 标签。配送样本只带街道，自提样本只带门店编号。测试先用生产配置逐一解码，检查得到的具体类型及其专属字段；随后送一个陌生标签，确认应用能给出可识别的失败结果。标签名称由应用定义，测试与它保持一致。

## 读后有感

若两个子类共用同一组可空字段，一个拼错的标签可能让界面同时出现空门店和空地址。多写一条陌生标签样本就能看出这种结果。

## 思考

调用方最早能在哪一层知道自己拿到了哪一种回复？
