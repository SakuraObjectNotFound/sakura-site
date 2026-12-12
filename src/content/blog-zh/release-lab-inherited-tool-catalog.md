---
title: "工具声明移到 Java 接口后，模型还能看见它吗"
description: "LangChain4j 1.16.0 支持继承父类和接口上声明的 @Tool 方法。重构后单元测试仍能直接调用实现类，模型看到的工具清单则需要另查。"
pubDate: 2026-06-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "AI News", "langchain4j"]
featured: false
draft: false
---

LangChain4j 1.16.0 支持继承父类和接口上声明的 @Tool 方法。重构后单元测试仍能直接调用实现类，模型看到的工具清单则需要另查。 [langchain4j/langchain4j 1.16.0 · 2026-06-05](https://github.com/langchain4j/langchain4j/releases/tag/1.16.0)

## 在项目里验证

为查书工具准备三个微型实现，把同一声明分别留在具体类、父类和接口中，一次只注册一个。让假的聊天模型截取第一份请求，把工具名、说明和参数结构保存下来。断言每次都只有一个查书工具，再各发一次相同参数的调用确认实现被执行一次。

## 读后有感

把目录快照留在重构提交旁，代码审核者就能直接看到一次接口提取有没有改变模型所见的契约。

## 思考

哪个接口变更可以通过编译，却会改变工具目录里的参数说明？
