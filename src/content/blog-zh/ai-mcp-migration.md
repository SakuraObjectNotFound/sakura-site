---
title: "从 MCP 草案到交互表单，一次兼容性演练"
description: "按规范状态和客户端能力安排验收，准备一个只能显示文本的后备客户端。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["AI 资讯", "Model Context Protocol"]
draft: false
ai: {"kind": "news", "eventDate": "2026-11-24", "source": "https://blog.modelcontextprotocol.io/posts/mcp-turns-two/", "publisher": "Model Context Protocol"}
---

让两个客户端查同一张申请单。甲能显示交互表单，乙只能显示文本。两边都要能读到编号、当前状态和下一步。中途断开连接，再用同一个业务编号查询，确认状态来自业务系统，避免依赖上次界面里的临时选择。

各节月日对应 2026 年的公告或论文版本。以下练习由本站设计，用来复查这些技术在具体任务里的表现。

<span id="case-ai-desk-mcp-candidate-migration"></span>

## 05-21 · 五月的 MCP 候选规范给迁移测试划出了范围

MCP 项目公布面向 7 月规范的候选版本，列出无状态协议核心、扩展框架和弃用策略等变化。5 月 21 日拿到的是供开发者验证的候选文本。 [Model Context Protocol · 2026-05-21](https://blog.modelcontextprotocol.io/posts/2026-07-28-release-candidate/)

**迁移前留一份调用记录**

维护内部文档工具时，可以把客户端版本、服务器版本和协商出的能力记在一张表里。先做三次只读检查：列目录、读一个已知条目、查询一个不存在的条目。候选实现的现象单独记录，生产环境继续按它实际支持的版本填写。

<span id="case-ai-desk-mcp-july-specification"></span>

## 07-28 · MCP 七月规范发布，无状态核心怎样影响工具调用

MCP 项目发布 2026-07-28 正式规范，包含无状态协议核心、可缓存的列表结果和更新后的 SDK。应用自己保存的业务状态仍需要有明确的归属。 [Model Context Protocol · 2026-07-28](https://blog.modelcontextprotocol.io/posts/2026-07-28/)

**第二次查询还需要什么**

假设一个只读工具查找工单。向它请求 A-17 时，把工单号作为这次调用的输入，再以同一身份用新连接重复查询。两次应定位到同一张工单。工具若需要使用者身份，还要通过服务端核准的身份上下文取数，这项检查与连接是否复用是两件事。

<span id="case-ai-desk-interactive-tool-results"></span>

## 01-26 · MCP 工具的结果可以是一张可操作的表单

MCP 项目发布首个正式扩展 MCP Apps。支持该扩展的客户端能在对话中显示工具返回的交互界面，例如表单、图表或仪表板。 [Model Context Protocol · 2026-01-26](https://blog.modelcontextprotocol.io/posts/2026-01-26-mcp-apps/)

**预约一间会议室**

拿会议室预约举例：查询可以先展示候选房间和时间段，让使用者点选。真正订房是另一个动作。做产品验收时，可以打开选择界面后直接退出，检查日历中是否产生了预约。这样的例子能把“看见可用房间”和“已经订好”区分开。

<span id="case-ai-desk-mcp-two-years"></span>

## 11-24 · MCP 两周年回顾里，稳定扩展和草案为什么要分开读

MCP 项目的两周年回顾将企业管理授权列为稳定扩展，也介绍了仍在原型阶段的文件传输工作。这两项内容在同一篇回顾里处于不同阶段。 [Model Context Protocol · 2026-11-24](https://blog.modelcontextprotocol.io/posts/mcp-turns-two/)

**三个不同的日期**

给团队整理技术选型时，除了功能名称，还应保留公告日期、成熟度和当前客户端是否实现。把某功能写成“稳定扩展，客户端尚待验证”，接手的人就知道下一步该找版本记录。把原型单列，也能防止产品排期误把它当成交付承诺。

## 读后有感

断线重连后，要是还能认出 A-17，我就安心了一半。另一半得看换成纯文字的客户端时，编号、进度和下一步还在不在。我会把那条文字回复和当时用的规范版本存到一起。半年后再测，少了哪一行就看得出来了。

## 思考

短信只写着“申请 A-17 已收到”。表单打不开，你还想补上什么，才能知道现在该等消息，还是得补交资料？
