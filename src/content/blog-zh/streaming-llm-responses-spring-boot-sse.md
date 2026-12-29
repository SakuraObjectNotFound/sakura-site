---
title: "用 SSE 在 Spring Boot 里流式返回 LLM 响应"
description: "让 Spring Boot 通过 SSE 分段发送模型回复，观察浏览器断开后服务端如何结束处理。"
pubDate: 2026-11-24
updatedDate: "2026-12-26"
tags: ["Spring AI", "SSE", "WebFlux", "Spring Boot", "Java"]
featured: false
draft: false
---

屏幕上已经打出“完成”两个字，浏览器还在等。它等什么？

假设模型要八秒才能写完回答。Spring AI 的 `Flux<String>` 会陆续交出一段段文字，Spring Boot 把每段装进一个服务器发送事件（SSE），浏览器收到就显示。读者能提前开读，关掉窗口时也得把取消信号传回生成端。

[下载本地练习包](/downloads/spring-labs-35d625af.zip)。用 JDK 17、Maven 3.9，在含有 `pom.xml` 的目录执行 `mvn package`，再执行 `java -jar target/spring-labs-1.0.0.jar`。看到 `READY` 后打开本机演示页 `http://127.0.0.1:8080/`。它只监听本机，用固定的四个片段代替模型，第一次构建需要下载依赖，运行时不需要 API 密钥。

先盯住第一行的两个空格。页面应该逐段写出 `Spring AI 集成`，另起一行显示“完成”。如果看到 `SpringAI集成`，请把开发者工具里的原始响应和页面文字放在一起比。[SSE 解析规则](https://html.spec.whatwg.org/multipage/server-sent-events.html#event-stream-interpretation)会去掉冒号后紧跟的一个空格。原样发送字符串时，片段开头的空格正好可能落在那里。这里把片段放进 JSON 的 `text` 字段。

<div hidden data-reading-section="overview"></div>

## 整体形状

浏览器发出一次请求，服务器保持响应打开。模型客户端每交付一段文本，就发送一个事件。片段不保证对应单个 token。下面是练习包发出的完整一轮事件。

```text
data:{"text":"Spring"}

data:{"text":" AI"}

data:{"text":" 集成"}

data:{"text":"\n完成"}

event:done
data:{"text":""}
```

顺着空行数，一共五个事件。第四个里，换行和“完成”都属于正文。第五个才叫 `done`，它的 `text` 反而是空的。就算把第四段文字改成“下回再聊”，浏览器也得等到第五个事件才知道这次发送顺利结束。

这条连接上只有服务器在往浏览器发文字，SSE 就够用。若双方都要在同一条连接上随时发送消息，可以考虑 WebSocket。

<div hidden data-reading-section="dependencies"></div>

## 依赖

如果要接真实模型，下面是已有项目的两项依赖片段，版本由 Spring Boot 3.5.0 和 Spring AI 1.0.0 的依赖管理提供。练习包只用 WebFlux、嵌入式 Tomcat 和本地 `ChatModel`，无需再加模型提供方的 starter。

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

<div hidden data-reading-section="chat-client"></div>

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

<div hidden data-reading-section="controller"></div>

## 流式 Controller

```java
import java.time.Duration;
import org.springframework.http.codec.ServerSentEvent;

@RestController
class ChatController {

  record Fragment(String text) {}

  private final ChatClient chatClient;

  ChatController(ChatClient chatClient) {
    this.chatClient = chatClient;
  }

  @GetMapping(value = "/api/chat/stream", produces = MediaType.TEXT_EVENT_STREAM_VALUE)
  public Flux<ServerSentEvent<Fragment>> stream(@RequestParam String q) {
    return chatClient.prompt()
        .system("You are a concise Java backend assistant.")
        .user(q)
        .stream()
        .content()
        .timeout(Duration.ofMinutes(2))
        .map(text -> ServerSentEvent.builder(new Fragment(text)).build())
        .concatWithValues(ServerSentEvent.builder(new Fragment("")).event("done").build());
  }
}
```

`produces` 让 Spring 用 SSE 格式写响应。普通消息携带文本片段，只有上游正常完成才会追加 `event: done`。这个事件标记传输完成，模型是否因长度限制而截断还要查看服务商的结束原因。

不用浏览器也能测：

```bash
curl -N "http://localhost:8080/api/chat/stream?q=Explain+Spring+AI+in+one+paragraph"
```

如果 PowerShell 把 `curl` 当成别的命令，请用 `curl.exe`。`-N` 关掉 curl 自己的缓冲。如果仍然整段出现，分别记录上游交付和浏览器接收的时间，再直连服务绕过代理做对照。

<div hidden data-reading-section="browser"></div>

## 浏览器端

```html
<pre id="output"></pre>
<script>
  const output = document.getElementById('output');
  const source = new EventSource('/api/chat/stream?q=' + encodeURIComponent('What is RAG?'));

  source.onmessage = (event) => {
    output.textContent += JSON.parse(event.data).text;
  };

  source.addEventListener("done", () => source.close());

  source.onerror = () => {
    source.close();
    output.textContent += '\n[answer interrupted]';
  };
</script>
```

`EventSource` 在响应体读完后也可能重连。收到 `done` 就关闭连接，提前断线则保留已有文字并提示回答中断。用这两种情况分别测试，确认网络面板里没有第二次生成请求。示例只用公开测试问题，真实聊天内容放入 POST 请求体更合适，避免让问题出现在 URL 日志里。可用 `fetch` 读取流，配合 `AbortController` 取消。

想试中断，先按 Ctrl+C 停下程序，改用 `java "-Dlab.mode=cut" -jar target/spring-labs-1.0.0.jar` 启动，再刷新页面。保留下来的文字应是 `Spring AI`，后面会多一行 `[answer interrupted]`。用 `java "-Dlab.mode=long" -jar target/spring-labs-1.0.0.jar` 重启，文字还在增加时关闭页面，再到终端找 `UPSTREAM_CANCEL`。这只验证取消到达了本地模拟流。

做个旁路观察。在消息回调入口和 `output.textContent` 更新后各记一次 `performance.now()`，并带上同一片段的序号。再录一次屏，用发送动作对齐日志和画面，逐帧找第一个看得见的字。日志能告诉你文字何时写进 DOM。录屏的帧率会限制估算上屏时间的精度。

<div hidden data-reading-section="mvc"></div>

## 如果必须留在 Spring MVC

已有 Spring MVC 服务可以保留上面的 `Flux<ServerSentEvent<Fragment>>` 和 `text/event-stream` 声明。Spring MVC 会把多值流适配成异步响应，无需在 Controller 里手动 `subscribe()`。确保已有的 Web 栈与 Reactor 依赖可用。

等待下一片文本时，Servlet 请求线程可以释放。实际响应写操作仍然可能阻塞，Spring MVC 通过 `AsyncTaskExecutor` 执行这些写操作。用慢速客户端压测执行器的队列、并发上限和异步超时。

<div hidden data-reading-section="proxies"></div>

## 会让流“消失”的代理

先在直连应用的终端里看每段什么时候出现。再经过平时使用的代理发一次同样的请求。若两边收到的文字一模一样，到达时间却差了一截，按下面几处逐项查。

<div hidden data-reading-section="nginx"></div>

### Nginx

和练习程序在同一台机器上试时，把以下 `location` 放进另一个端口的 `server` 块，例如让 Nginx 监听 `127.0.0.1:18089`。再把上面 curl 地址的端口改成 18089，比较两个响应的空格和换行。

```nginx
location /api/chat/stream {
    proxy_pass http://127.0.0.1:8080;
    proxy_http_version 1.1;
    proxy_set_header Connection "";
    proxy_buffering off;
    proxy_cache off;
    proxy_read_timeout 300s;
}
```

这里用 `proxy_buffering off` 关闭这一层的响应缓冲。另一种控制方式是让上游应用返回 `X-Accel-Buffering: no`，前提是代理配置允许处理该响应头。

<div hidden data-reading-section="cloudflare"></div>

### Cloudflare

SSE 能过 Cloudflare，但要确保响应不被缓存、`Content-Type` 正确。如果整块到达，先直连源站测，别在边缘层猜。

<div hidden data-reading-section="spring"></div>

### Spring

检查有没有哪一步先把片段拼成一个字符串，再包成 `ResponseEntity<String>` 或 `Mono<String>`。如果最后一段来了才能交出这个字符串，前面几段就只能一起等。

<div hidden data-reading-section="errors"></div>

## 错误、取消、超时

- **上游报错**。保留已收到的部分，标明未完成，不发送 `done`。记录错误类型和请求 ID。
- **客户端断开**。确认取消信号能到达模型客户端，并检查服务商侧的生成是否随之停止。
- **超时**。上面的 Controller 把 `.timeout(Duration.ofMinutes(2))` 放在 `.content()` 和 `.map(...)` 之间，限制首段等待时间和相邻文本片段的间隔。超时会使流以错误结束，跳过 `done` 事件。每分钟来一个片段时，两分钟的空闲超时永远不会触发。要限制整个回答的时长，还需另设请求截止时间并在到期时取消生成。

<div hidden data-reading-section="limitations"></div>

## 流式解决不了什么

试过断流以后，翻一下聊天记录。屏幕上留下的 `Spring AI`，刷新后还应不应该在？若要留，就连同“回答中断”一起保存。若只收完整回答，先等到 `done`，再检查模型的结束原因。

读者提前看到了第一句，模型还要接着生成后半段。总费用和回答质量各得另测。若下游是个批处理程序，非得等一整份 JSON 才能开工，直接返回完整结果也就够了。

至于流里写的“已发货”能不能信，下一篇去订单服务里查。

<div hidden data-reading-section="related"></div>

## 相关阅读

- [在现有 Spring Boot 项目里加 RAG](/zh/blog/spring-ai-rag-existing-spring-boot/)
- [Java 里的 Tool Calling](/zh/blog/spring-ai-tool-calling-java/)
- [Spring AI 还是 LangChain4j](/zh/blog/spring-ai-vs-langchain4j/)

<div hidden data-reading-section="reflection"></div>

## 读后有感

服务端说早发了，浏览器说早收了。轮到屏幕作证，只有光标在那儿一闪一闪。还得请它旁边那个字露个面，读者才知道自己等了多久。

<div hidden data-reading-section="question"></div>

## 思考

三段消息一秒来一段，画面上却一起冒出来。你有每次接收和写入文字的日志，还有一段带时间的录屏。对齐同一次发送后，哪种时间分布说明页面攒着没写？哪种值得接着查绘制环节？
