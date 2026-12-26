---
title: "What wrote the first line of your Java MCP subprocess?"
description: "A two-process Java test shows how a startup message can occupy the first protocol line. Check flushing and error routing before connecting an MCP client."
pubDate: "2026-12-20"
firstPublished: "2026-12-20"
tags: ["Engineering","Java","MCP","Spring AI"]
featured: false
draft: false
summaryZh: "用两个 Java 进程复现标准输出被日志占用的问题。测试换行、刷新和错误流分离，给 MCP 接入留一条离线诊断路径。"
---

A desktop assistant reports that it cannot parse the first message from a tool. Launch the tool by hand and a friendly `ready` appears. That line is worth following.

[Spring AI 2.1.0](https://github.com/spring-projects/spring-ai/releases/tag/v2.1.0) lists support for modern MCP client connections. The [MCP transport specification](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports) gives us a clear contract to test independently. A subprocess reads requests from standard input. Each line on standard output carries a protocol message. Diagnostics can go to standard error.

## Play both ends with one class

Save `PipeProbe.java` in a fresh directory. Run `javac -encoding UTF-8 PipeProbe.java` there, then `java PipeProbe`, using JDK 17. The process you start by hand is the parent. It uses [ProcessBuilder](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/ProcessBuilder.html) to start two children in turn. Both run the same class, the first with `mixed` and the second with `split`.

```java
import java.io.*;
import java.nio.file.Path;
import static java.nio.charset.StandardCharsets.UTF_8;

public class PipeProbe {
    static final String PING = "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"ping\"}";
    static final String REPLY = "{\"jsonrpc\":\"2.0\",\"id\":1,\"result\":{}}";

    public static void main(String[] args) throws Exception {
        if (args.length > 0) {
            (args[0].equals("mixed") ? System.out : System.err).println("ready");
            var in = new BufferedReader(new InputStreamReader(System.in, UTF_8));
            if (PING.equals(in.readLine())) System.out.println(REPLY);
            return;
        }
        String exe = System.getProperty("os.name").startsWith("Windows") ? "java.exe" : "java";
        String java = Path.of(System.getProperty("java.home"), "bin", exe).toString();
        for (String mode : new String[]{"mixed", "split"}) {
            var child = new ProcessBuilder(java, "-cp", ".", "PipeProbe", mode)
                .redirectError(ProcessBuilder.Redirect.INHERIT).start();
            try (var out = child.outputWriter(UTF_8);
                 var in = child.inputReader(UTF_8)) {
                out.write(PING + "\n");
                out.flush();
                System.out.println(mode + " " + REPLY.equals(in.readLine()));
                while (in.readLine() != null) { }
            }
            if (child.waitFor() != 0) throw new IOException(mode);
        }
    }
}
```

The parent prints `mixed false` followed by `split true`. In the second case `ready` goes to standard error, so it may still appear between the two lines in a terminal. In PowerShell, run `java PipeProbe 2> diagnostic.txt` to see it separately.

## Follow a single line

The parent calls `in.readLine()` on the child’s standard output. In the first run it reads `ready` and compares it with `REPLY`. By the time it gets to the valid response on the next line, it has already printed `false`. In the second run, `System.err` sends the greeting to the terminal. The first line on standard output is now the reply.

Keep `flush()` on the sending side. Otherwise one side may be buffering the request while its peer waits for a complete line.

Both parties in this probe agree on a single fixed ping message, so a string comparison suffices. A real client parses JSON, matches response IDs and follows the [initialisation sequence](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle). This probe talks only to its own short-lived child. A long-running tool also needs read deadlines and separate handling for notifications and process exit.

[Download the practice files](/downloads/java-ai-practice-20261220.zip) · `PipeProbe.java`

## Reflection

The child process says a polite hello. Trouble is, the client expects the first protocol message. Move `ready` to standard error and the same greeting still reaches my terminal. This time the conversation can actually begin.

## A question to consider

The tool still stalls under the desktop assistant. The log starts with `stderr: ready` and stdout stays empty. Can you blame the greeting this time? Which two events on the sending side would help distinguish a buffered request from one already flushed?
