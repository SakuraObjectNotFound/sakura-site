---
title: "结构化结果过了三道接口，还剩哪些类型信息"
description: "从请求约束、多态返回值到代理之间的传输，验证缺失、空值和数字类型。"
pubDate: "2026-12-22"
firstPublished: "2026-12-22"
tags: ["Java", "AI News", "spring-ai", "langchain4j"]
draft: false
---

准备三张报价单，折扣字段分别省略、写成数字 0、写成字符串“0”。依次保存请求声明、工具返回和接收端反序列化结果。第一张代表尚未报价，第二张表示明确无折扣，第三张要按契约决定是否接受。任意两张单据第一次变得无法区分时，先查这一步的转换是否符合契约。第三节的 A2A 实验用数量和编号演示了怎样在反序列化前保留一份 JSON 样本。

<span id="case-release-lab-structured-output-per-request"></span>

## 在同一个 Spring AI 客户端上切换结构化输出

Spring AI 1.1.4 加入动态关闭原生结构化输出的能力。一个接口返回对象、另一个接口写自由文本时，值得检查两个请求的设置是否彼此独立。 [spring-projects/spring-ai v1.1.4 · 2026-03-26](https://github.com/spring-projects/spring-ai/releases/tag/v1.1.4)

### 对象和自由文本轮流请求

让同一段测试代码发出三次调用：提取姓名与城市、写一句问候、再提取姓名与城市。给项目使用的提供程序接一个本地测试端点，保存序列化后的三份请求。前后两份应带有应用为该提供程序选择的结构化输出配置，中间一份应采用自由文本约定。最后分别检查对象解码和普通文本显示。

<span id="case-release-lab-polymorphic-tool-returns"></span>

## 两种返回类型，共用一组反序列化验收用例

LangChain4j 1.14.0 增加对多态返回值和工具参数的支持。Java 端有两个子类，并不能单独证明调用方能把两类响应区分开。 [langchain4j/langchain4j 1.14.0 · 2026-04-30](https://github.com/langchain4j/langchain4j/releases/tag/1.14.0)

### 轮流读取两种返回类型

在自己的序列化约定中给配送和自提分别约定 kind 标签。配送样本只带街道，自提样本只带门店编号。测试先用生产配置逐一解码，检查得到的具体类型及其专属字段；随后送一个陌生标签，确认应用能给出可识别的失败结果。标签名称由应用定义，测试与它保持一致。

<span id="case-release-lab-typed-a2a-wire-values"></span>

## 给有类型的 A2A 参数留一份传输样本

LangChain4j 1.13.1 修正了有类型的 A2A 智能体如何取得实参类型。日志中的 17 既可能是数字，也可能是两个字符。 [langchain4j/langchain4j 1.13.1 · 2026-04-23](https://github.com/langchain4j/langchain4j/releases/tag/1.13.1)

### 对照传输前后的类型

让本地测试接收器记录反序列化前的 JSON。定义两个不同参数：quantity 是整数，reference 是字符串。传 quantity 为 17、reference 为“017”，再把 quantity 改成 0 跑一次。断言接收端看到的 JSON 节点类型、前导零和数值都正确；打印日志时不要把两个值提前格式化成字符串。

## 读后有感

报价员还没填折扣，程序倒先替他写了个零。为了找出这支勤快的笔，我会把缺字段、数字 0 和字符串“0”三张单据并排过一遍。哪两张最先分不清，就从那一步查起。

## 思考

旧客户端读不懂新格式时，给接手的人留下什么原始信息，才能分清对方确实没打折，还是根本没报价？
