---
title: "Streaming LLM Responses in Spring Boot with SSE"
description: "Stream model output over SSE from Spring Boot and follow server cleanup after the browser disconnects."
summaryZh: "让 Spring Boot 通过 SSE 分段发送模型回复，观察浏览器断开后服务端如何结束处理。"
pubDate: 2026-11-24
updatedDate: "2026-12-26"
tags: ["Spring AI", "SSE", "WebFlux", "Spring Boot", "Java"]
featured: false
draft: false
---

The word “完成” (complete) has appeared on screen. The browser is still waiting. What is it waiting for?

Suppose a model takes eight seconds to finish an answer. Spring AI supplies a sequence of text fragments as a `Flux<String>`. Spring Boot sends each fragment as a server-sent event (SSE), so the browser can display it as it arrives. Readers can start early. If they close the window, cancellation should travel back to the generator.

[Download the local exercises](/downloads/spring-labs-35d625af.zip). Use JDK 17 and Maven 3.9. In the directory containing `pom.xml`, run `mvn package`, then `java -jar target/spring-labs-1.0.0.jar`. Wait for `READY` and open the local demo at `http://127.0.0.1:8080/`. It binds to the loopback interface and uses four fixed fragments. The first build needs the dependencies, but running the exercise needs no API key.

Watch the two spaces on the first line. You should see `Spring AI 集成` arrive in pieces and then “完成” on a new line. If you see `SpringAI集成`, compare the raw response in the network panel with the page. The [SSE parsing rules](https://html.spec.whatwg.org/multipage/server-sent-events.html#event-stream-interpretation) remove one space immediately after the colon. A leading space in a raw string fragment can land in that position. Here we put the fragment inside a JSON `text` field.

<div hidden data-reading-section="overview"></div>

## The shape of the solution

The server keeps one HTTP response open. Each text fragment becomes an event. Fragments can span multiple tokens. Here is the complete event stream from the exercise.

```text
data:{"text":"Spring"}

data:{"text":" AI"}

data:{"text":" 集成"}

data:{"text":"\n完成"}

event:done
data:{"text":""}
```

Count the events separated by blank lines. There are five. The newline and “完成” in the fourth event are part of the reply. The fifth event is named `done` and its `text` field is empty. Even if we change the fourth fragment to “See you soon”, the browser still waits for the fifth event to confirm a clean finish.

SSE fits this one-way flow of text from server to browser. Consider WebSocket when both ends need to send messages at any time over the same connection.

<div hidden data-reading-section="dependencies"></div>

## Dependencies

For an existing project connecting to a provider, these are two dependency entries under Spring Boot 3.5.0 and Spring AI 1.0.0 dependency management. The local exercise uses WebFlux, embedded Tomcat and a local `ChatModel`. Leave the provider starter out of that exercise.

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

<div hidden data-reading-section="chat-client"></div>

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

<div hidden data-reading-section="controller"></div>

## Streaming controller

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

The `produces` setting selects SSE framing. Ordinary messages carry text fragments. The final `event: done` is appended only after normal upstream completion. This signals that delivery finished. Check the provider’s finish reason separately to detect a generation length limit.

Test it without a browser:

```bash
curl -N "http://localhost:8080/api/chat/stream?q=Explain+Spring+AI+in+one+paragraph"
```

Use `curl.exe` if PowerShell resolves `curl` to an alias. `-N` disables curl's buffering. If everything appears at once, compare upstream and browser timestamps, then try the same request directly against the application.

<div hidden data-reading-section="browser"></div>

## Browser client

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

`EventSource` can reconnect even after reading the response to the end. Close it on `done`. On an earlier disconnect, keep the partial text and mark it as interrupted. Test both cases and check that the browser never starts a second generation. Use public test questions here. For private prompts, use `fetch` with a POST body to keep them out of URL logs, read the stream and cancel with `AbortController`.

For an interruption, stop the app with Ctrl+C, restart with `java "-Dlab.mode=cut" -jar target/spring-labs-1.0.0.jar` and reload the page. Expect `Spring AI` followed by `[answer interrupted]` on the next line. Restart with `java "-Dlab.mode=long" -jar target/spring-labs-1.0.0.jar`, close the page while the output is growing and look for `UPSTREAM_CANCEL` in the terminal. That signal only confirms cancellation reached the local stub.

For a timing check, log `performance.now()` on entry to the message handler and just after updating `output.textContent`. Include the same fragment number in both entries. Record the screen, line up the send action with its log entry, then step through the frames to find the first visible letter. The log measures DOM updates. The recording’s frame rate limits the precision of the visibility estimate.

<div hidden data-reading-section="mvc"></div>

## If you must stay on Spring MVC

An existing Spring MVC application can keep the `Flux<ServerSentEvent<Fragment>>` return type and `text/event-stream` mapping above. With Reactor available, Spring MVC adapts the multi-value stream to an asynchronous response. Let the framework manage the subscription.

The initial servlet thread can return while the application waits for more text. Actual response writes can still block. Spring MVC schedules them on an `AsyncTaskExecutor`. Test executor queue depth, concurrency limits and async timeouts with slow clients.

<div hidden data-reading-section="proxies"></div>

## The proxies that break streaming

Watch when each fragment arrives in a terminal connected directly to the application. Repeat through the usual proxy. If the text matches but the timing differs, check the following points.

<div hidden data-reading-section="nginx"></div>

### Nginx

For a local comparison, put this `location` inside a `server` block listening on another port, for example `127.0.0.1:18089`. Change the port in the curl command to 18089 and compare the spaces and line breaks in both responses.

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

`proxy_buffering off` disables response buffering at this proxy. The upstream application can also send `X-Accel-Buffering: no` when the proxy is configured to honor that header.

<div hidden data-reading-section="cloudflare"></div>

### Cloudflare

SSE works through Cloudflare, but make sure the response is not cached and the origin sends the correct `Content-Type`. If you see the whole answer arrive at once, test the origin directly first; do not debug the model until you have ruled out the edge.

<div hidden data-reading-section="spring"></div>

### Spring

Check whether a step collects the fragments into a single string for a `ResponseEntity<String>` or `Mono<String>`. If that string is ready only after the last fragment arrives, all the earlier fragments have to wait too.

<div hidden data-reading-section="errors"></div>

## Error handling and cancellation

- **Upstream error.** Keep the partial answer, mark it incomplete and omit `done`. Log the error category and request ID.
- **Client disconnect.** Verify that cancellation reaches the model client and check whether the provider actually stops generation.
- **Timeout.** In the controller above, `.timeout(Duration.ofMinutes(2))` between `.content()` and `.map(...)` limits the wait for the first fragment and the gaps between later fragments. A timeout ends the stream with an error and skips the `done` event. One fragment every minute would keep the stream alive indefinitely. Set a separate deadline and cancel generation when it expires to cap the total duration.

<div hidden data-reading-section="limitations"></div>

## What streaming does not fix

After trying the interrupted stream, look at the chat history. Should `Spring AI` still be there after a reload? If so, save the interruption marker with the text. If history is reserved for finished replies, wait for `done` and check the model’s finish reason.

While the reader is already on the first sentence, the model is still generating the rest. Measure total cost and answer quality separately. A batch job that needs a complete JSON document before it can start may do just as well with a single response.

## Next

If the stream says “shipped”, how do we know? The next exercise checks the order service.

<div hidden data-reading-section="related"></div>

## Related

- [Add RAG to an existing Spring Boot app](/blog/spring-ai-rag-existing-spring-boot/)
- [Tool calling in Java](/blog/spring-ai-tool-calling-java/)
- [Spring AI vs LangChain4j](/blog/spring-ai-vs-langchain4j/)

<div hidden data-reading-section="reflection"></div>

## Reflections

The server says it sent the text ages ago. The browser says it arrived just as early. On screen the cursor blinks away, the only witness so far. The reader’s still waiting for the first letter beside it.

<div hidden data-reading-section="question"></div>

## A question to consider

Three messages arrive a second apart but appear together. You have a log of arrivals and text updates plus a timestamped screen recording. Align them at the same send action. What timing pattern points to delayed DOM writes? Which pattern warrants a closer look at painting?
