---
title: "Where to enforce a five-byte limit on a fragmented MCP message"
description: "Split a Chinese character across two fragments to test message size, UTF-8 decoding and the exact boundary."
pubDate: "2026-12-21"
updatedDate: "2026-12-26"
firstPublished: "2026-12-21"
tags: ["Engineering","Java","MCP","UTF-8"]
featured: false
draft: false
summaryZh: "把一个汉字拆到两个片段中，检查消息总长度、UTF-8 解码时机和恰好等于上限的情况。"
---

A colleague receives `A猫B` with replacement characters in the middle. Every byte is present in the sender’s log. The receiver may have converted two reads to text independently.

The LangChain4j [1.11.13](https://github.com/langchain4j/langchain4j/releases/tag/1.11.13) and [1.19.6](https://github.com/langchain4j/langchain4j/releases/tag/1.19.6) releases both mention message size limits for MCP transports. Five bytes is our deliberately tiny test limit.

## Three ways to measure a message

There are three Unicode code points and five UTF-8 bytes here. In hex they read `41 E7 8C AB 42`. Split after the second byte and the pieces have lengths two and three. The middle character occupies three bytes, straddling the cut.

Save as `MessageWindow.java` and run `java "-Dfile.encoding=UTF-8" MessageWindow.java` with JDK 17.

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

Expect `true` followed by `limit`. Five bytes fill the first allowance exactly. With a limit of four, each piece fits on its own while the complete message exceeds the allowance by one. Checking the remaining space first keeps excess data out of the buffer.

## Move the cut

Change both split positions to 1, then 3 and 4. The results should stay the same. Now set `right[0]` to `(byte) 0xff` before the first call. The length check still passes. The [strict decoder](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/nio/charset/CharsetDecoder.html) reports a coding error.

Both pieces passed to `join` already belong to one message. On a long-lived connection a single read can contain the end of one message and the start of another. Suppose the transport identifies two bytes of the first message and three of the next. Charge two more bytes to the first message. Once it is complete and processed, release its buffer. The count for the next message starts at three.

[Download the practice files](/downloads/java-ai-practice-20261221.zip) · `MessageWindow.java`

## Reflection

In UTF-8, A猫B fills exactly five bytes. The cat can straddle a read boundary and test the equality sign on the size limit at the same time. At a limit of 5 I want the cat back in one piece. At 4 I want the receiver to reject the whole message.

## A question to consider

A hundred messages are half received and every one is within its own limit. What overall limit would you put on the receiver?
