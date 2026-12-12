---
title: "Streaming LLM Responses in Spring Boot with SSE"
description: "How to stream tokens from Spring AI to a browser without buffering, plus the MVC vs WebFlux trade-off and the proxy settings that break it."
summaryZh: "用 WebFlux + SSE 把 Spring AI 的 token 流式送到浏览器，并处理 Nginx、Cloudflare、超时和取消。"
pubDate: 2026-11-24
updatedDate: "2026-12-12"
tags: ["Spring AI", "SSE", "WebFlux", "Spring Boot", "Java"]
featured: false
draft: false
---

A reply takes eight seconds to finish. Deliver the opening words as they arrive so the reader can start, and carry cancellation upstream when the tab closes. Both events belong in the design of a streaming endpoint.

In Spring Boot, the cleanest way to stream tokens to a browser is **Server-Sent Events** over a `Flux<String>`. This article shows the WebFlux version, the MVC fallback, and the infrastructure settings that quietly turn a stream back into a single response.

## The shape of the solution

The browser opens one HTTP request. The server keeps the response open and writes events as the model produces tokens:

```text
data: Spring

data:  AI

data:  integration

data:  is
```

SSE is a good fit because it is one-way, text-based, and works through most proxies. If you need bidirectional traffic, use WebSocket instead.

## Dependencies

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

`spring-boot-starter-webflux` brings Reactor. Do not add `spring-boot-starter-web` at the same time unless you intentionally want MVC; mixing both changes which stack auto-configures.

## ChatClient bean

```java
@Configuration
class ChatConfig {

  @Bean
  ChatClient chatClient(ChatModel chatModel) {
    return ChatClient.builder(chatModel).build();
  }
}
```

## Streaming controller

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

Spring AI's `.stream().content()` returns a `Flux<String>` of content deltas. The `produces` value is what tells Spring to frame each element as an SSE event.

Test it without a browser:

```bash
curl -N "http://localhost:8080/api/chat/stream?q=Explain+Spring+AI+in+one+paragraph"
```

`-N` disables curl's buffering. If the output appears all at once, the problem is usually a proxy or a buffering layer, not the model.

## Browser client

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

`EventSource` reconnects automatically on some failures. For a chat request, that is usually wrong: you do not want the server to regenerate the answer. Close the source on error, or use `fetch` with a `ReadableStream` if you need an `AbortController`.

## If you must stay on Spring MVC

WebFlux is the path of least resistance. If the application is already MVC and you cannot add WebFlux, return an `SseEmitter` and subscribe to the same `Flux`:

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

This works, but it ties up a servlet thread per stream. At low concurrency that is fine; at high concurrency, WebFlux is the better tool.

## The proxies that break streaming

The code can be correct and the stream can still arrive as one blob. Check these in order:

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

`proxy_buffering off` is the important line. `X-Accel-Buffering: no` tells Nginx not to buffer even when a global rule enables it.

### Cloudflare

SSE works through Cloudflare, but make sure the response is not cached and the origin sends the correct `Content-Type`. If you see the whole answer arrive at once, test the origin directly first; do not debug the model until you have ruled out the edge.

### Spring

Do not wrap the `Flux` in a `ResponseEntity<String>`, a `Mono<String>`, or anything that collects the stream. Return `Flux<String>` and let the framework frame it.

## Error handling and cancellation

Three cases matter:

- **Upstream model error.** The stream terminates; send a final event with a user-friendly message and log the provider error.
- **Client disconnect.** The subscription is cancelled; make sure any provider-side stream is cancelled too. Reactor handles this if you do not swallow the cancellation signal.
- **Timeout.** Set a maximum duration for a single answer. A stream that never ends is worse than a timeout.

A simple guard is to apply a timeout on the `Flux`:

```java
return chatClient.prompt()
    .user(q)
    .stream()
    .content()
    .timeout(Duration.ofMinutes(2));
```

## What streaming does not fix

Streaming improves perceived latency, not total cost or answer quality. It also makes logging harder: you now need to assemble the final response if you want to store it. Decide up front whether you store partial output, final output, or both.

For a chat UI, stream. For a batch job or an API that returns JSON, do not add SSE just because it looks modern; a normal response is easier to test and operate.

## Next

The next step is usually tool calling: letting the model query your Spring services instead of guessing. That is the next article.

## Related

- [Add RAG to an existing Spring Boot app](/blog/spring-ai-rag-existing-spring-boot/)
- [Tool calling in Java](/blog/spring-ai-tool-calling-java/)
- [Spring AI vs LangChain4j](/blog/spring-ai-vs-langchain4j/)

## Reflections

I would mark three moments on one trace. The server sends a chunk, the browser receives it, and the reader sees the first word. A long wait after receipt points me towards rendering and batching. Check clock alignment before comparing timestamps from different machines.

## A question to consider

Close the page after two chunks. Which server-side observation would show that generation stopped upstream as well?
