---
title: "用 SSE 在 Spring Boot 里流式返回 LLM 响应"
description: "用 WebFlux + SSE 把 Spring AI 的 token 流式送到浏览器，并处理 Nginx、Cloudflare、超时和取消。"
pubDate: 2026-11-24
updatedDate: "2026-12-12"
tags: ["Spring AI", "SSE", "WebFlux", "Spring Boot", "Java"]
featured: false
draft: false
---

用户按下发送，模型要八秒才能写完。让第一段文字先出现在屏幕上，读者就能先读；窗口关掉时，也要把取消传回正在生成的那一端。把这两个时刻一起纳入流式接口的设计。

在 Spring Boot 里，最顺手的做法是 **WebFlux + `Flux<String>` + SSE**。这篇给 WebFlux 版本、MVC 兜底方案，以及那些会悄悄把流缓冲成一大块的代理配置。

## 整体形状

浏览器发一个请求，服务端保持连接，模型每吐一个 token，就写一个事件：

```text
data: Spring

data:  AI

data:  集成

data:  其实
```

SSE 适合单向、文本、能穿过大多数代理的场景。要双向通信用 WebSocket。

## 依赖

```xml
<dependency>
  <groupId>org.springframework.boot</groupId>
  <artifactId>spring-boot-starter-webflux</artifactId>
</dependency>
<dependency>
  <groupId>org.springframework.ai</groupId>
  <artifactId>spring-ai-starter-model-openai</artifactId>
</dependency>
```

不要同时加 `spring-boot-starter-web`，除非你清楚最后会启用哪套栈。

## ChatClient

```java
@Configuration
class ChatConfig {

  @Bean
  ChatClient chatClient(ChatModel chatModel) {
    return ChatClient.builder(chatModel).build();
  }
}
```

## 流式 Controller

```java
@RestController
class ChatController {

  private final ChatClient chatClient;

  ChatController(ChatClient chatClient) {
    this.chatClient = chatClient;
  }

  @GetMapping(value = "/api/chat/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
  public Flux<String> stream(@RequestParam String q) {
    return chatClient.prompt()
        .system("You are a concise Java backend assistant.")
        .user(q)
        .stream()
        .content();
  }
}
```

`produces` 是关键：告诉 Spring 把每个元素按 SSE 事件写出去。

不用浏览器也能测：

```bash
curl -N "http://localhost:8080/api/chat/stream?q=Explain+Spring+AI+in+one+paragraph"
```

`-N` 关掉 curl 自己的缓冲。如果输出还是一整块，先怀疑代理，不要怀疑模型。

## 浏览器端

```html
<pre id="output"></pre>
<script>
  const output = document.getElementById('output');
  const source = new EventSource('/api/chat/stream?q=' + encodeURIComponent('What is RAG?'));

  source.onmessage = (event) => {
    output.textContent += event.data;
  };

  source.onerror = () => {
    source.close();
    output.textContent += '\n[stream closed]';
  };
</script>
```

`EventSource` 某些失败会自动重连。对聊天请求来说，这通常不是你想要的：用户不想让服务端重答一遍。出错就关掉，或者用 `fetch` + `ReadableStream` 自己控制 `AbortController`。

## 如果必须留在 Spring MVC

WebFlux 最省事。已有 MVC 应用不想加 WebFlux，可以用 `SseEmitter` 订阅同一个 `Flux`：

```java
@GetMapping(value = "/api/chat/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
public SseEmitter stream(@RequestParam String q) {
  SseEmitter emitter = new SseEmitter(0L);

  chatClient.prompt()
      .user(q)
      .stream()
      .content()
      .subscribe(
          token -> {
            try {
              emitter.send(token);
            } catch (IOException e) {
              emitter.completeWithError(e);
            }
          },
          emitter::completeWithError,
          emitter::complete
      );

  return emitter;
}
```

能用，但每个流占一个 servlet 线程。并发一高，WebFlux 更合适。

## 会让流“消失”的代理

代码对，流还是变成一大块？按顺序查：

### Nginx

```nginx
location /api/chat/stream {
    proxy_pass http://app:8080;
    proxy_http_version 1.1;
    proxy_set_header Connection "";
    proxy_buffering off;
    proxy_cache off;
    proxy_read_timeout 300s;
    add_header X-Accel-Buffering no;
}
```

`proxy_buffering off` 是重点；`X-Accel-Buffering: no` 防止全局规则又把缓冲打开。

### Cloudflare

SSE 能过 Cloudflare，但要确保响应不被缓存、`Content-Type` 正确。如果整块到达，先直连源站测，别在边缘层猜。

### Spring

不要把它包成 `ResponseEntity<String>` 或 `Mono<String>`，那等于把流收集起来了。

## 错误、取消、超时

- **上游报错**：流会结束；给用户一个友好的结束事件，同时记录 provider 错误。
- **客户端断开**：订阅会被取消；确保上游流也取消。Reactor 一般会处理，前提是你没把取消信号吞掉。
- **超时**：给单个回答设最大时长。永不结束的流比超时更糟。

```java
return chatClient.prompt()
    .user(q)
    .stream()
    .content()
    .timeout(Duration.ofMinutes(2));
```

## 流式解决不了什么

流式改善的是“感觉快”，不是成本、也不是答案质量。它还会让日志变麻烦：你要自己拼出最终回答才能存。先决定存不存、存部分还是完整。

聊天 UI，值得流式；批处理或返回 JSON 的 API，别为了时髦上 SSE。

下一篇聊工具调用：让模型查你的 Spring 服务，而不是靠猜。

## 相关阅读

- [在现有 Spring Boot 项目里加 RAG](/zh/blog/spring-ai-rag-existing-spring-boot/)
- [Java 里的 Tool Calling](/zh/blog/spring-ai-tool-calling-java/)
- [Spring AI 还是 LangChain4j](/zh/blog/spring-ai-vs-langchain4j/)

## 读后有感

我想在同一张图上标出三个时刻，服务端发出第一段、浏览器收到第一段、读者看到第一个字。前两个点挨得很近，第三个却很远时，就该看前端攒了多少内容才更新一次界面。跨机器比较时间戳前，还要核对时钟。

## 思考

页面收到两段文字后立刻关闭，怎样在服务端确认上游生成也停了？
