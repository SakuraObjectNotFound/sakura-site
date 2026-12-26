---
title: "Java 开发者转 AI 工程：从辅助编程到第一个应用"
description: "从现有的 Spring Boot 接口出发，逐步加入模型调用、文档检索和带参数校验的工具。"
pubDate: 2026-12-10
updatedDate: "2026-12-27"
tags: ["Java", "AI Engineering", "Spring AI", "Learning"]
featured: false
draft: false
---
“我的订单怎么查不到？”

这张工单没写订单号。客服回一句“查不到”，顾客多半会以为你查过了。可你拿什么查的？

接下来的四周要用到一个能在本机启动、能跑测试的 Spring Boot 订单接口。手头已有项目，可以直接从第一阶段开始。第一次见 Java，先走一遍 [Java 入门路线](/zh/learn/#java)。还没搭好项目，也能在浏览器里把这张工单试一遍。

## 没填单号和查无此单，差几次查询？

复制下面整段，打开 [Java 自由编程](/zh/ai/lab/code/#scratch/java)。编辑器里若有自己的代码，先另存一份。点进编辑器，全选，粘贴，参数栏留空，点“运行”。这个小程序只认识一张模拟订单 A17，不连数据库，也用不上模型账号。

```java
public class Main {
    static int queries = 0;

    static String lookup(String id) {
        queries++;
        return "A17".equals(id) ? "shipped" : "unknown order";
    }

    static String reply(String id) {
        if (id == null || id.trim().isEmpty()) return "missing orderId";
        return lookup(id);
    }

    public static void main(String[] args) {
        System.out.println(reply(null) + " | queries=" + queries);
        System.out.println(reply("A17") + " | queries=" + queries);
    }
}
```

看控制台里的两行。

```text
missing orderId | queries=0
shipped | queries=1
```

从 `main` 里的两次 `reply` 看起。第一次传入 `null`，表示没给单号。程序当场返回，没走到查单的 `lookup`。第二次给了 A17，查到已发货。每进一次 `lookup`，`queries++` 就给查询总数加一。

把第一行打印语句里的 `reply(null)` 换成 `reply("A71")`，再运行。看清楚，7 和 1 换了个位。第一行变成 `unknown order | queries=1`，第二行的总数累到 2。现在才有底气说“查过了，没这单”。

回到项目，把开头那句提问原样存进测试，订单号留空。第一周请编程助手帮忙读代码、补测试。往后三周，你要做出能接这张工单的另一个助手。四周后再问同一句，看看它先去查了什么。

## 第一阶段：用 AI 辅助 Java 开发

先从接口名字往里找，哪一行读订单号，哪一行查数据库？把相关代码和一个漏填订单号的样例交给编程助手，让它指出现在这条请求会走到哪一步。自己运行一次，对照它的解释。

这次先约定，缺订单号就告诉调用方缺了哪个字段，查询次数应当是零。让助手先写一条能检查这两件事的测试，再改参数校验。翻一下修改前后的差异（diff），检查它动过的 SQL、外部代码和依赖版本。在本机执行项目的构建和测试命令，确认填对订单号的人仍能正常查询。

不要把密钥、生产数据库内容或未经允许的用户数据粘进提示词。让助手使用脱敏样例，涉及生产写入时保留人工审批。

## 第二阶段：做一个 Spring Boot 问答接口

先把“解释这条日志”做成一个 Spring Boot 接口。选好模型服务商，把 API 密钥放进环境变量或密钥管理服务。接口收到问题和脱敏日志，用 Spring AI 的 `ChatClient` 发给模型，服务端检查返回内容后再交给提问的人。引入哪些 starter 依赖、配置写在哪里，按项目所用版本核对[官方文档](https://docs.spring.io/spring-ai/reference/1.0/api/chatclient.html)。

准备十条脱敏的故障样例，每条先自己写下能确定的原因、还缺的线索和下一步查法。第一条就拿上周的测试结果。假如日志只写“请求缺少订单号”，回答里却说“这笔订单不存在”，这一题就算错了。你有上周那条查询次数为零的断言作证。

再给一段只有 `NullPointerException` 和一行调用栈的日志。先看回答能否定位出错行，指出还缺哪些变量的值。补上源码和脱敏输入，看看它能不能把范围缩小。存下这两次输入和评分依据。调用时记录模型版本、耗时、失败类型和费用，给超时、重试次数和开销都设上限。

## 第三阶段：加入自己的资料

同事听完“缺订单号”，还得问一句“去哪儿找”。给助手一页测试用的查询说明，写清从哪个页面能看到订单号。把说明分段，给每段生成一串表示内容的数，也就是向量，存进能按相似程度查找的索引。有人提问时，把有权查看的相关段落找出来，连同出处和问题一起交给模型。这就是这次用的检索增强生成（RAG）。

先看送进去的原文有没有那条路径，再看答复引用的是哪一段。把写着路径的段落抽掉，更新索引再问。没有别的依据时，助手该承认手册里没写，别给人编出一个菜单。

动手路线：[Spring AI 和 pgvector 入门](/zh/blog/spring-ai-rag-existing-spring-boot/)，然后阅读 [RAG 检索与回答评估](/zh/blog/evaluate-rag-retrieval-and-answers/)。

## 第四阶段：让模型使用工具

把订单号补上，问“发货了吗”。手册再详细，也没记下今天仓库里发生的事。给助手接一个只读的 Java 查单方法。模型按约定的格式提出请求，应用从登录会话取出账号，核对权限，通过后才把查到的状态交给模型。

给测试订单换一次状态，手册保持原样。再问同一句，核对答复里的状态、工具返回值和访问记录。另试一次查询超时，看看答复会不会沿用旧状态。写操作留待以后，加上确认、防重复执行和审计再开放。参考[站内 Tool Calling 教程](/zh/blog/spring-ai-tool-calling-java/)。

在本机把这条只读路径跑通，画出哪一步检查权限。日后要连外部工具或资料，可以再看 MCP 这套连接协议。想把刚才的检查方法交给智能体反复用，可以把任务说明和需要的样例整理成一份 Skill。

## 四周练习计划

| 周次 | 下周能拿来重跑的材料 |
| --- | --- |
| 一 | 原请求、给编程助手的提示词、代码差异和验证命令 |
| 二 | 十条输入和评分依据，另附耗时、失败和费用记录 |
| 三 | 查得到与查不到操作步骤时，实际送给模型的段落和答复 |
| 四 | 同一笔测试订单改状态前后的两份查询记录，以及拒绝访问和超时的记录 |

每周把可运行的项目留下来，在 README 里写清怎么启动、哪条样例还会失败、下一次准备查什么。最后把开头那张工单交给同事。他要是问“你怎么知道它没查过数据库”，就把第一周那条测试翻出来。

## 参考资料

- [Spring AI 1.0 ChatClient](https://docs.spring.io/spring-ai/reference/1.0/api/chatclient.html)
- [MCP 架构](https://github.com/modelcontextprotocol/modelcontextprotocol/blob/2025-11-25/docs/docs/learn/architecture.mdx)
- [Agent Skills 规范](https://github.com/agentskills/agentskills/blob/main/docs/specification.mdx)

## 读后有感

第一周那张工单我愿意一直留到第四周。标题就叫“查不到订单”，订单号空着。助手要是刚学会用工具就替我填了个号，先请它指一指，顾客这五个字里，哪一个长得像数字？

## 思考

同事补了订单号。系统一查，订单所属账号和当前登录账号对不上。手册里的查单步骤还能讲吗？查到的物流信息该不该显示？给同事回一句试试。
