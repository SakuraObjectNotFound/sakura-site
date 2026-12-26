---
title: "Java 连不上 MCP 子进程，先检查第一行到底是谁写的"
description: "用两个 Java 进程复现标准输出被日志占用的问题。测试换行、刷新和错误流分离，给 MCP 接入留一条离线诊断路径。"
pubDate: "2026-12-20"
firstPublished: "2026-12-20"
tags: ["技术长文","Java","MCP","Spring AI"]
featured: false
draft: false
---

桌面助手报错，说工具启动后第一条消息无法解析。把工具单独运行，终端上却友好地印出 `ready`。这一行就是值得追下去的线索。

[Spring AI 2.1.0](https://github.com/spring-projects/spring-ai/releases/tag/v2.1.0)列出了现代 MCP 客户端连接支持。[MCP 传输规范](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports)对标准输入输出的约定尤其适合单独检查。子进程从标准输入接收请求，标准输出每行是一条协议消息，诊断文字可以走标准错误。

## 在同一个类里扮演两端

把文件存为 `PipeProbe.java`，放在空目录里。用 JDK 17 在该目录执行 `javac -encoding UTF-8 PipeProbe.java`，再执行 `java PipeProbe`。你手动启动的这一个是父进程。它用 [ProcessBuilder](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/ProcessBuilder.html) 再启动两个子进程，都运行这个类，先传 `mixed`，再传 `split`。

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

父进程依次写出 `mixed false` 和 `split true`。后一次的 `ready` 走标准错误，在终端里仍可能夹在两行之间。用 PowerShell 执行 `java PipeProbe 2> diagnostic.txt`，可以单独查看它。

## 跟着一行文字走一遍

父进程拿 `in.readLine()` 读的是子进程的标准输出。第一次读到 `ready`，跟 `REPLY` 比，当然对不上。下一行才是有效回复，可这时程序已经打印了 `false`。第二次，`System.err` 把提示送到了终端，父进程从标准输出读到的第一行正好就是回复。

还要留着发请求时的 `flush()`，否则一端可能还在缓冲区里攒字，另一端已经在等完整的一行。

这里双方事先约定了一条固定的 ping 报文，所以直接比较字符串。正式客户端需要解析 JSON、按 ID 关联响应，并遵循[初始化流程](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle)。这个本地探针只和自己的子进程通信。连接长驻工具还要为读取设置截止时间，单独处理通知和进程退出。

[下载本期练习源码](/downloads/java-ai-practice-20261220.zip) · `PipeProbe.java`

## 读后有感

子进程挺客气，开口先打招呼。偏偏客户端等的是第一条协议消息。把 `ready` 请到标准错误去，终端上看着还是那句招呼，两边总算聊上了。

## 思考

换到桌面助手，工具还是卡着。日志里第一行是 `stderr: ready`，标准输出一直空着。还能把这次故障算在开场白头上吗？再补哪两条发送端记录，能分清请求还在缓冲区里，还是已经写了出去？
