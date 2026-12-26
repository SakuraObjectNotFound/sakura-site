---
category: "technology"
weight: 35
publicDomain: false
sourceUrl: "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Runtime.Version.html"
sourceDate: "2026-12-22"
titleZh: "JDK 升级后，分清文件、字符集与网络的变化"
descriptionZh: "两个文件看起来都停在右花括号，长度却差一个字节。用 JDK 17 重现差别，再从本地文件查到 HTTP 和目标网络。"
bylineZh: "objectnotfound"
signalZh: "JEP 322 · JEP 378 · JEP 400 · JEP 408 · JEP 321 · JEP 418 · JEP 380 · JEP 373"
sourceLabelZh: "对照文档 · JEP 322"
readBasisZh: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNoteZh: "两份文件摆在一块，最后都是一个右花括号。我大概能来回看上五遍，才肯把最后一个字节印出来瞧瞧。原来一边是 7D，另一边还多了个 0A。看起来一样这件事，编辑器帮了不少忙，也替我藏了不少事。"
questionZh: "我看了两个文件的末尾，就敢在工单上写“只多了一个换行”。同事圈住那个“只”字，把工单退回来了。我还欠他哪一次比对？"
titleEn: "Separating file, encoding and network changes in a JDK upgrade"
descriptionEn: "Two files appear to end with a brace. Reproduce their one-byte difference on JDK 17, then isolate the disk, HTTP and network stages of a JDK upgrade."
bylineEn: "objectnotfound"
signalEn: "JEP 322 · JEP 378 · JEP 400 · JEP 408 · JEP 321 · JEP 418 · JEP 380 · JEP 373"
sourceLabelEn: "Reference · JEP 322"
readBasisEn: "Each section links to its technical reference. The opening scenario is our own. Check individual features against the relevant version."
authorNoteEn: "Both files appear to end with a closing brace. I could stare at them five times before I think to print the last byte. One ends in 7D. The other has an extra 0A. My editor has been wonderfully helpful in making them look alike and rather less helpful in showing me why they differ."
questionEn: "I check the ends of the two files and write “Only an extra newline” on the ticket. A colleague circles “Only” and sends it back. What comparison do I still owe them?"
---
The editor shows a closing `}` on both lines. A customer’s byte check accepts only one. Start with two inputs that differ in a known way and see if your tools can tell.

Save `LastByte.java` as UTF-8. On JDK 17 or 21 run `javac -encoding UTF-8 LastByte.java` followed by `java LastByte`. Both source encoding and data encoding are explicit.

```java
import java.nio.charset.StandardCharsets;
import java.util.HexFormat;

class LastByte {
    public static void main(String[] args) {
        for (var s : new String[]{"中}", "中}\n"}) {
            byte[] bytes = s.getBytes(StandardCharsets.UTF_8);
            System.out.println(bytes.length + " " + HexFormat.of().formatHex(bytes));
        }
    }
}
```

Read the number before the space as a byte count. To its right, each pair of hexadecimal digits stands for one byte. Mark off the pairs.

| Actual output | Grouped by byte |
| --- | --- |
| `4 e4b8ad7d` | `e4 b8 ad 7d` |
| `5 e4b8ad7d0a` | `e4 b8 ad 7d 0a` |

The first three pairs encode 中. The `7d` is the closing brace. Line them up and the extra `0a` on the second line is the newline.

Now record length and final bytes at three points. An extra byte on disk sends you back to the producer. A difference on a local HTTP round trip calls for checking the response body and reader. If only the target machine fails to fetch the file, follow its connection path.

## Check the running version and the characters written

<span id="case-036-jep-322"></span>

### JEP 322 · Time-Based Release Versioning

Comparing the printed strings lexically can put 10 before 9. Use Runtime.Version to compare version numbers and record the full build separately when reproducing a production issue.

Take `21.0.9` and `21.0.10`. After the common prefix, a text comparison sees `9` and `1`. That puts 10 first. Treat the last component as an integer and 9 comes first.

[Oracle · JDK 17 · Runtime.Version.compareTo](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Runtime.Version.html)

<span id="case-048-jep-378"></span>

### JEP 378 · Text Blocks

The compiler processes incidental indentation, and the position of the closing delimiter affects the final newline. Compare the bytes of a fixture before and after converting it, especially if the fixture is signed or compared literally.

A human looking at a JSON document may ignore the newline after the closing brace. A digest does not. Print the byte length and the final byte of each fixture when investigating an unexpected difference.

Move the closing delimiter from just after the final brace to its own line. A change from 0x7D to 0x0A at the end identifies a trailing line feed.

[Oracle · JDK 17 · Text Blocks](https://docs.oracle.com/en/java/javase/17/text-blocks/index.html)

<span id="case-053-jep-400"></span>

### JEP 400 · UTF-8 by Default

Open a previously exported file using both the default and the explicitly recorded legacy encoding. A file that contains only ASCII cannot demonstrate the difference, so include a real non-ASCII name.

An old import of the name 张 may decode incorrectly while every status code and record number appears intact. Start from known archived bytes and an independently recorded correct name; a round trip through the same wrong decoder proves little.

The UTF-8 bytes for 茶 are E8 8C B6. If three extra bytes precede them, inspect the prefix separately from the text.

[Oracle · JDK 21 · Charset.defaultCharset](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/charset/Charset.html)

## Serve and read the file locally

<span id="case-055-jep-408"></span>

### JEP 408 · Simple Web Server

Put a page and a small asset in a temporary directory and request each from a browser. Inspect the URL when a relative asset loads from the wrong directory.

With no other base URL set, a reference to `icons/book.png` from `/notes/index.html` resolves to `/notes/icons/book.png`. Check the requested URL in the network panel, then look for that relative file under the served directory. The HTTP status is only the last link in this chain.

Serve an index.html and a small image from a temporary directory. A visible picture verifies a static path. Form submission still needs a handler.

[Oracle · JDK 21 · jwebserver -b](https://docs.oracle.com/en/java/javase/21/docs/specs/man/jwebserver.html)

<span id="case-035-jep-321"></span>

### JEP 321 · HTTP Client API

Fetch the same small resource with a string handler and an input-stream handler. In the second case the caller also owns the lifetime of the stream.

If a reader stops after the first newline, place the response stream in a try-with-resources block around the read. Compare that path with reading to EOF so the early exit has a defined cleanup path too.

Have the server send headers and delay the body. Time ofInputStream and ofString separately. For the stream, also time the final read.

[Oracle · JDK 17 · BodyHandlers.ofInputStream / ofString](https://docs.oracle.com/en/java/javase/17/docs/api/java.net.http/java/net/http/HttpResponse.BodyHandlers.html)

## What changes on the target machine?

<span id="case-058-jep-418"></span>

### JEP 418 · Internet-Address Resolution SPI

A test provider can map a fixture name to a controlled address. Observe both forward and reverse lookup, and distinguish the resolver's answer from a later failure to connect to the service.

Resolve a fixture hostname to loopback, then attempt a connection to an unused local port. The resolver can return the expected address even as the subsequent connection fails. Report those results on separate lines.

Return the same address for two test names. A reverse lookup yielding a single name cannot reconstruct both original inputs.

[Oracle · JDK 21 · InetAddressResolverProvider](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/net/spi/InetAddressResolverProvider.html#system-wide-resolver)

<span id="case-049-jep-380"></span>

### JEP 380 · Unix-Domain Socket Channels

Run the client and server under the accounts that will actually use the service and inspect ownership of the socket directory. Include a restart with a stale socket path in the exercise.

If the client reports that the path exists but no service answers, record the process listening there before removing anything. A path left by a crashed process and a live listener require different recovery actions.

Have both local processes print their resolved socket paths. Identical relative names can resolve differently in separate working directories.

[Oracle · JDK 17 · UnixDomainSocketAddress.of](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/net/UnixDomainSocketAddress.html)

<span id="case-046-jep-373"></span>

### JEP 373 · Reimplement the Legacy DatagramSocket API

For a telemetry reader, exercise the normal packet loop, a receive timeout and closing the socket while waiting. These are separate aspects of behaviour a happy-path packet exchange cannot cover.

Have a local sender emit two labelled datagrams, then stop. First let the receiver time out; in a separate run close it from its owner thread. Record the termination reason and verify that shutdown actually joins the receiver.

Send a short message to the same socket after a timeout. It can still receive data. A closed socket needs a different recovery path.

[OpenJDK 15+36 · DatagramSocket.java · DatagramChannel](https://github.com/openjdk/jdk/blob/jdk-15%2B36/src/java.base/share/classes/java/net/DatagramSocket.java)

If the package changed with the JDK, capture the launcher command too. [Why a Java program works locally but fails after delivery](/reading/field-jdk-runtime/)
