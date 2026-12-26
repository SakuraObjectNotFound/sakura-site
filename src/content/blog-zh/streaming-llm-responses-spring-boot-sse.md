---
title: "用 SSE 在 Spring Boot 里流式返回 LLM 响应"
description: "让 Spring Boot 通过 SSE 分段发送模型回复，观察浏览器断开后服务端如何结束处理。"
pubDate: 2026-11-24
updatedDate: "2026-12-26"
tags: ["Spring AI", "SSE", "WebFlux", "Spring Boot", "Java"]
featured: false
draft: false
---

用户按下发送，模型要八秒才能写完。让第一段文字先出现在屏幕上，读者就能先读；窗口关掉时，也要把取消传回正在生成的那一端。把这两个时刻一起纳入流式接口的设计。

这个 Spring Boot 示例把 Spring AI 的 `Flux<String>` 转成 SSE 事件。浏览器既要显示回答片段，也要能区分正常结束和中途断线。

## 整体形状

浏览器发出一次请求，服务器保持响应打开。模型客户端每交付一段文本，就发送一个事件。片段不保证对应单个 token。下面只展示前几个事件。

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
import java.time.Duration;
import org.springframework.http.codec.ServerSentEvent;

@RestController
class ChatController {

  private final ChatClient chatClient;

  ChatController(ChatClient chatClient) {
    this.chatClient = chatClient;
  }

  @GetMapping(value = "/api/chat/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
  public Flux<ServerSentEvent<String>> stream(@RequestParam String q) {
    return chatClient.prompt()
        .system("You are a concise Java backend assistant.")
        .user(q)
        .stream()
        .content()
        .timeout(Duration.ofMinutes(2))
        .map(text -> ServerSentEvent.builder(text).build())
        .concatWithValues(ServerSentEvent.builder("ok").event("done").build());
  }
}
```

`produces` 让 Spring 用 SSE 格式写响应。普通消息携带文本片段，只有上游正常完成才会追加 `event: done`。这个事件标记传输完成，模型是否因长度限制而截断还要查看服务商的结束原因。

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

  source.addEventListener("done", () => source.close());

  source.onerror = () => {
    source.close();
    output.textContent += '\n[answer interrupted]';
  };
</script>
```

`EventSource` 在响应体读完后也可能重连。收到 `done` 就关闭连接，提前断线则保留已有文字并提示回答中断。用这两种情况分别测试，确认网络面板里没有第二次生成请求。示例只用公开测试问题，真实聊天内容放入 POST 请求体更合适，避免让问题出现在 URL 日志里。可用 `fetch` 读取流，配合 `AbortController` 取消。

## 如果必须留在 Spring MVC

已有 Spring MVC 服务可以保留上面的 `Flux<ServerSentEvent<String>>` 和 `text/event-stream` 声明。Spring MVC 会把多值流适配成异步响应，无需在 Controller 里手动 `subscribe()`。确保已有的 Web 栈与 Reactor 依赖可用。

等待下一片文本时，Servlet 请求线程可以释放。实际响应写操作仍然可能阻塞，Spring MVC 通过 `AsyncTaskExecutor` 执行这些写操作。用慢速客户端压测执行器的队列、并发上限和异步超时。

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
}
```

这里用 `proxy_buffering off` 关闭这一层的响应缓冲。另一种控制方式是让上游应用返回 `X-Accel-Buffering: no`，前提是代理配置允许处理该响应头。

### Cloudflare

SSE 能过 Cloudflare，但要确保响应不被缓存、`Content-Type` 正确。如果整块到达，先直连源站测，别在边缘层猜。

### Spring

不要把它包成 `ResponseEntity<String>` 或 `Mono<String>`，那等于把流收集起来了。

## 错误、取消、超时

- **上游报错**。保留已收到的部分，标明未完成，不发送 `done`。记录错误类型和请求 ID。
- **客户端断开**。确认取消信号能到达模型客户端，并检查服务商侧的生成是否随之停止。
- **超时**。上面的 Controller 把 `.timeout(Duration.ofMinutes(2))` 放在 `.content()` 和 `.map(...)` 之间，限制首段等待时间和相邻文本片段的间隔。超时会使流以错误结束，跳过 `done` 事件。每分钟来一个片段时，两分钟的空闲超时永远不会触发。要限制整个回答的时长，还需另设请求截止时间并在到期时取消生成。

## 流式解决不了什么

流式改善的是“感觉快”，不是成本、也不是答案质量。它还会让日志变麻烦：你要自己拼出最终回答才能存。先决定存不存、存部分还是完整。

聊天 UI，值得流式；批处理或返回 JSON 的 API，别为了时髦上 SSE。

下一篇聊工具调用：让模型查你的 Spring 服务，而不是靠猜。

## 相关阅读

- [在现有 Spring Boot 项目里加 RAG](/zh/blog/spring-ai-rag-existing-spring-boot/)
- [Java 里的 Tool Calling](/zh/blog/spring-ai-tool-calling-java/)
- [Spring AI 还是 LangChain4j](/zh/blog/spring-ai-vs-langchain4j/)

## 读后有感

服务端说“早发了”，浏览器说“早收了”，屏幕上那个光标倒是不慌不忙，还在闪。验收流式回复，我想把第一个字真正出现在眼前的那一刻也记下来。

## 思考

浏览器每秒收到一段，三段文字却同时出现在屏幕上。在哪两处记下时间，能分清是页面攒着没更新，还是文字已经写进页面、浏览器却迟迟没画出来？
