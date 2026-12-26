---
title: "MCP 消息分两次送达，5 字节的上限该在哪里查？"
description: "把一个汉字拆到两个片段中，检查消息总长度、UTF-8 解码时机和恰好等于上限的情况。"
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
tags: ["技术长文","Java","MCP","UTF-8"]
featured: false
draft: false
---

把 `A猫B` 发给同事，对方说中间的字变成了几个替换字符。看发送日志，原始字节一个也没少。问题可能出在读端把两次收到的数据分别转成了字符串。

LangChain4j 的 [1.11.13](https://github.com/langchain4j/langchain4j/releases/tag/1.11.13) 和 [1.19.6](https://github.com/langchain4j/langchain4j/releases/tag/1.19.6) 都记录了 MCP 传输层的消息大小限制。为了观察边界，这里把练习上限缩到 5 字节。这个数字只用于测试。

## 一条消息有三种长度

这里有三个 Unicode 码点、五个 UTF-8 字节。按十六进制把字节列出来，得到 `41 E7 8C AB 42`。在第二个字节后拆开，左边长 2，右边长 3。猫字占了中间三个字节，任何一边单独解码都得不到完整的字。

保存为 `MessageWindow.java`，用 JDK 17 运行 `java "-Dfile.encoding=UTF-8" MessageWindow.java`。

```java
import java.io.*;
import java.nio.*;
import static java.nio.charset.StandardCharsets.UTF_8;

public class MessageWindow {
    static String join(int limit, byte[]... pieces) throws IOException {
        var buffer = new ByteArrayOutputStream();
        for (byte[] p : pieces) {
            if (p.length > limit - buffer.size()) throw new IOException("limit");
            buffer.writeBytes(p);
        }
        return UTF_8.newDecoder().decode(ByteBuffer.wrap(buffer.toByteArray())).toString();
    }
    public static void main(String[] args) throws IOException {
        byte[] b = "A猫B".getBytes(UTF_8);
        byte[] left = java.util.Arrays.copyOf(b, 2);
        byte[] right = java.util.Arrays.copyOfRange(b, 2, b.length);
        System.out.println(join(5, left, right).equals("A猫B"));
        try {
            join(4, left, right);
            throw new AssertionError();
        } catch (IOException e) {
            System.out.println(e.getMessage());
        }
    }
}
```

第一行应为 `true`。第二行应为 `limit`。第一次合计正好 5，允许通过。第二次把上限调到 4，两块各自都放得下，合起来却超了一字节。先比较剩余空间再追加，也避免先把超限内容写进缓冲区。

## 换一个切口再试

把两个数组切分位置同时改成 1、3、4，结果应该相同。接着在第一次调用前把 `right[0]` 改成 `(byte) 0xff`。此时长度检查仍通过，[严格解码器](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/nio/charset/CharsetDecoder.html)会报告编码错误。

`join` 拿到的两块字节已经确定属于同一条消息。长连接上，一次读取也可能拿到上一条的末尾和下一条的开头。假设协议层分出前 2 字节属于上一条，后 3 字节属于下一条，就给上一条再记 2 字节。处理完它，释放它的缓冲区，下一条从 3 字节算起。

[下载本期练习源码](/downloads/java-ai-practice-20261221.zip) · `MessageWindow.java`

## 读后有感

用 UTF-8 写下 A猫B，正好占满五个字节。这只猫既能蹲在两次读取的接缝上，又能帮我检查上限那个等号。上限是 5 时得把猫完整拼回来，调到 4 时我倒盼着它把整条消息拦住。

## 思考

如果同时有一百条消息只收到一半，每条都没超限，你还想给整个接收器设一道什么上限？
