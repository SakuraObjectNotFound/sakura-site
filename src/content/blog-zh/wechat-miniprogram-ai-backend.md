---
title: "微信小程序 + Spring Boot AI 后端：架构笔记"
description: "沿一条微信小程序消息追踪 Spring Boot 后端，区分用户身份、会话状态和模型调用的职责。"
pubDate: 2026-10-28
updatedDate: "2026-12-26"
tags: ["WeChat", "Spring Boot", "AI", "Architecture"]
featured: false
draft: false
---
小程序里只发了一句话，后台至少得回答两个问题。谁在问？这是刚才那次没收到回复的提问，还是一次新的提问？

先在测试环境只发一句“查一下订单进度”。登录时把临时凭证交给 Spring Boot，拿回应用签发的短期令牌。发送问题时带上这枚令牌，让服务端核实身份、检查额度，再用留在服务端的模型密钥发起调用。给这次问答一个请求编号，下面叫它 R1。

验收第一版时，先让 R1 返回一份完整答案。再模拟额度不足，看看页面能否保留刚才输入的问题，后台有没有多发起一次模型调用。等两条路都说得清，再把答案拆开传。

## 流程

```text
小程序
  -> wx.login() -> code
  -> POST /api/auth/login { code }
Spring Boot
  -> code2session -> openid
  -> 签发自己的短期 token
小程序
  -> POST /api/chat，带 token
Spring Boot
  -> 按 openid 限流
  -> 调 LLM
  -> 审核 / 记录
  -> 返回答案
```

小程序永远看不到模型 API key；后端也永远不信客户端传来的 `openid`——它只从 `code2session` 拿。

## 登录

[下载本地练习包](/downloads/spring-labs-35d625af.zip)，进入解压后含 `pom.xml` 的目录。用 Node.js 18 或更新版本执行 `node scripts/wx-check.cjs`。十种情况都用本机模拟的 `wx`。

留意终端里那行 `ok ok 2 local request(s)`。头一个 `ok` 表示测试通过，第二个是场景名。2 数的是 `wx.request`，一次换应用令牌，一次发问题。对照 `missing-code`，连登录请求都没发，计数为 0。再找 `missing-token`，登录请求发了，没换到令牌，计数就停在 1。

页面调用 `ask(wx, message, onAnswer, onProblem)`。这里约定登录与问答成功都返回 HTTP 200，前者提供 `token` 字段，后者提供 `answer`。`onAnswer` 负责显示答案，`onProblem` 根据错误类型提示用户并保留输入。代码中的 `api.example.com` 是占位域名。接真机前，先换成你配置好的 HTTPS 服务地址。

```js
function ask(wx, message, onAnswer, onProblem) {
  const origin = 'https://api.example.com';
  wx.login({
    fail: () => onProblem('login'),
    success: ({ code }) => {
      if (!code) return onProblem('missing-code');
      wx.request({
        url: origin + '/api/auth/login',
        method: 'POST',
        data: { code },
        fail: () => onProblem('login-network'),
        success: ({ statusCode, data }) => {
          if (statusCode !== 200 || !data || !data.token) {
            return onProblem('session');
          }
          wx.request({
            url: origin + '/api/chat',
            method: 'POST',
            header: { Authorization: 'Bearer ' + data.token },
            data: { message },
            fail: () => onProblem('chat-network'),
            success: ({ statusCode, data }) => {
              if (statusCode === 429) return onProblem('quota');
              if (statusCode !== 200 || !data || typeof data.answer !== 'string') {
                return onProblem('chat');
              }
              onAnswer(data.answer);
            },
          });
        },
      });
    },
  });
}
```

服务端把这次登录的 `code`、应用 appId 和 secret 一起交给 `code2session`。先核对调用结果，未拿到有效身份时终止登录。secret 放环境变量或密钥管理，别进仓库。

换完签发自己的 token。不要把微信的 `session_key` 发给客户端，也不要把 `openid` 当 bearer token。用带签名、短过期、可服务端吊销的 token，审计和踢人都方便。

## API 设计

把模型调用收在一个 service 后面：

```java
@PostMapping("/api/chat")
public ChatResponse chat(@RequestBody ChatRequest request, @AuthenticationPrincipal User user) {
  rateLimiter.check(user.openId());
  String answer = chatService.answer(request.message(), user);
  return new ChatResponse(answer);
}
```

`User` 是应用定义的登录用户，`ChatRequest` 和 `ChatResponse` 分别封装 `message` 和 `answer`。服务端应先验证令牌再注入用户，忽略请求体里自报的 `userId`。

用 JDK 17、Maven 3.9 在练习包里执行 `mvn "-Dtest=MiniTest" test`。首次执行会下载依赖。`WebTestClient` 只测上面的控制器，测试代码用固定身份代替登录校验。无效令牌返回 401，首次有效请求返回 200 和 `local-user hello`，再次请求超出额度返回 429。回答服务总共只调用一次。

客户端和控制器分开测试。练习包没有接入微信登录、签发令牌或启动完整小程序。下文的 R1 是设计重连时用的例子，还没有写入这两个请求。

## 流式是麻烦的部分

想按片段显示文字，可以先在目标基础库和真机上验证 `wx.request` 的 `enableChunked` 与 `RequestTask.onChunkReceived`。网络分块和 SSE 事件的边界可能不同。测试一个汉字分到两块、一个事件跨块、多个事件合在一块的情况。解析器需要保留未解完的 UTF-8 字节和未结束的事件。

若还要双向传递取消消息，可以用 `wx.connectSocket` 建立 WebSocket 连接。

- 验证连接身份，校验会话有效期。避免把长期令牌写进连接地址。
- 发一条带 request ID 的 `chat` 消息。
- 服务端推 `delta`，最后 `done`。
- 加心跳和服务端超时。
- 页面隐藏或用户取消时关闭 socket。

如果决定支持断线续传，可以先在纸上试一个约定。服务端给 R1 的每条 `delta` 编上连续序号。手机按顺序显示到第 4 条，发出的确认却只到第 3 条。重连并核实会话后，假设服务端还能重放这一份回复，依次发回第 4、5 条。

手机已经记着 R1 显示到 4，便跳过重复的 4，接上 5。这些序号属于应用消息，网络把一个汉字拆成两块也不会让它平白多出一个序号。若服务端无法重放原回复，保留已有文字并标明中断，另起的新回答使用新编号。

第一版也可以先返回完整答案，等待期间显示“正在输入”。

## 限流与配额

假设每个账号每分钟只能问一次。第一次请求到甲服务器，第二次到了乙。若两台机器都只数自己接到的请求，这个账号一分钟内已经问了两次。

- 按 openid 限制每分钟/每天请求数。
- 限制输入、输出 token。
- 多实例时，计数放 Redis，不要放 JVM 内存。
- 超限给明确提示和重试时间。
- 在 provider 侧再加一个全局预算告警。

## 审核与合规

发布前，按运营主体、服务地区、用户群体、模型供应商和数据流向列一张清单，交给负责合规的同事逐项核对。

- 明确输入审核和输出审核的时机。若片段已经展示，事后拦截无法撤回读者看过的文字。
- 只记录排障需要的请求 ID、时间和审核结果。确需跨请求关联时，使用受控的内部标识。
- 列出会发给模型供应商的字段，移除无关个人信息，定好保留期限、删除流程和举报入口。

## 域名与备案

分别列出 HTTPS 接口和 WebSocket 地址，在小程序后台核对域名配置，并在正式校验开启的真机环境下检查登录、问答和断线重连。选定托管地区前，结合账号类型核实域名、备案和平台审核要求。

## 第一版做什么

第一版先返回完整答案。把登录、问答、按 `openid` 共享的额度、输入输出审核和带请求编号的日志接起来，拿下面三次操作验收。

| 操作 | 页面上看什么 | 服务端查什么 |
| --- | --- | --- |
| 登录没有换到令牌 | 保留问题，提示登录失败 | 只有 `POST /api/auth/login`，没有 `POST /api/chat` |
| 登录成功，额度用完 | 保留原文，说明何时能再试 | 问答返回 429，模型调用次数没有增加 |
| 正常完成 | 一份完整答案 | 用 R1 查到这一次的用量和审核结果 |

三次都能对上，再给 R1 的片段编号，试着断一次网。

## 相关阅读

- [Java 里的 Tool Calling](/zh/blog/spring-ai-tool-calling-java/)
- [在现有 Spring Boot 项目里加 RAG](/zh/blog/spring-ai-rag-existing-spring-boot/)
- [Spring AI 还是 LangChain4j](/zh/blog/spring-ai-vs-langchain4j/)

## 读后有感

我想在手机刚显示完第 4 条那一刻切个网。切早一点，补发第 4 条刚好接上。晚一点，确认送到了，服务端就从第 5 条开始。偏偏中间这一小段，最容易让聊天框跟我打两遍招呼。

## 思考

R1 已经显示到第 4 条。你又提了一个新问题，编号是 R2，它的第 1 条和 R1 迟到的第 4 条一起到了。页面该留下哪一条？要拿哪两个编号来判断？
