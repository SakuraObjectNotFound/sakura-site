---
category: "technology"
weight: 35
publicDomain: false
sourceUrl: "https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Runtime.Version.html"
sourceDate: "2026-12-22"
title: "JDK 升级后，分清文件、字符集与网络的变化"
description: "两个文件看起来都停在右花括号，长度却差一个字节。用 JDK 17 重现差别，再从本地文件查到 HTTP 和目标网络。"
byline: "objectnotfound"
signal: "JEP 322 · JEP 378 · JEP 400 · JEP 408 · JEP 321 · JEP 418 · JEP 380 · JEP 373"
sourceLabel: "对照文档 · JEP 322"
readBasis: "各节附原始技术文档。开篇案例由本站设计，文中不同版本的特性需按各自适用范围验证。"
authorNote: "两份文件摆在一块，最后都是一个右花括号。我大概能来回看上五遍，才肯把最后一个字节印出来瞧瞧。原来一边是 7D，另一边还多了个 0A。看起来一样这件事，编辑器帮了不少忙，也替我藏了不少事。"
question: "我看了两个文件的末尾，就敢在工单上写“只多了一个换行”。同事圈住那个“只”字，把工单退回来了。我还欠他哪一次比对？"
---
编辑器里两行都以 `}` 收尾，老客户的校验却只认其中一行。先造一对已知不同的输入，看看排查工具能不能认出来。

把 `LastByte.java` 保存为 UTF-8。在 JDK 17 或 21 上执行 `javac -encoding UTF-8 LastByte.java`，再运行 `java LastByte`。这里特意写明源码与数据的编码。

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

两行输出各有两栏。先读空格前的数，那是字节数。右边那一长串，每两个字符合起来记一个字节。现在就能把它们拆开。

| 原样输出 | 按字节分开 |
| --- | --- |
| `4 e4b8ad7d` | `e4 b8 ad 7d` |
| `5 e4b8ad7d0a` | `e4 b8 ad 7d 0a` |

头三组是“中”，`7d` 是右花括号。对齐后，第二行多出的 `0a` 就是换行。

现在给出错的文件也记三次长度和尾字节。磁盘上已经多了一个字节，回头看生成它的代码。磁盘一致、本地 HTTP 取回后才变，检查响应体和读取方式。如果只有目标机器拿不到文件，再往下看连接路径。

## 先查实际运行版本和写进文件的字符

<span id="case-036-jep-322"></span>

### JEP 322 · 把发布版本号从字符串还原为数字

直接比较字符串，10 可能排到 9 前面。用 Runtime.Version 解析数字，同时在诊断报告中留存完整构建标识。

比如 `21.0.9` 和 `21.0.10`，前面都一样。把版本号当文字，接下来比较的是 `9` 和 `1`，10 反倒排在前面。把最后一段当整数比，才是 9 在前，10 在后。

[Oracle · JDK 17 · Runtime.Version.compareTo](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Runtime.Version.html)

<span id="case-048-jep-378"></span>

### JEP 378 · 文本块中的换行也属于数据

编译器会处理附带缩进，闭合定界符的位置也影响结尾的换行。迁移按字节比较或参与签名的样本时，直接对照转换前后的字节。

人读 JSON 时可能忽略右花括号后的换行，摘要计算却不会。对比时打印两份样本的字节长度和最后一个字节，可快速定位这类差异。

把结束的三个引号先放在右花括号后，再移到下一行。最后一字节若从 0x7D 变成 0x0A，就找到了多出的换行。

[Oracle · JDK 17 · Text Blocks](https://docs.oracle.com/en/java/javase/17/text-blocks/index.html)

<span id="case-053-jep-400"></span>

### JEP 400 · 默认 UTF-8 与旧数据文件

分别按默认值与历史导出使用的编码打开旧文件。只含 ASCII 的样本很难说明问题，选一个真实使用过的非 ASCII 名字会更有用。

旧数据里“张”可能读错，而状态码和记录编号全对。用历史原始字节和独立确认过的姓名做验收；同一个错误解码器自己往返一次并不能说明读对了。

把“茶”写入文件，UTF-8 下应看到 E8 8C B6。若文件头另有三个字节，先单独查它们，避免把标记也当作正文。

[Oracle · JDK 21 · Charset.defaultCharset](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/charset/Charset.html)

## 本机提供文件，本机再读一次

<span id="case-055-jep-408"></span>

### JEP 408 · 用一个本地文件服务器检验静态资源

把页面和一个小资源放进临时目录，从浏览器分别访问。相对资源加载失败时，先看浏览器实际请求的路径从哪一级开始。

页面 `/notes/index.html` 没有设置其他基准地址时，引用 `icons/book.png` 会请求 `/notes/icons/book.png`。先在网络面板查看请求地址，再按相对路径检查服务目录中的文件，HTTP 状态只是这条链的最后一环。

在临时目录放入 index.html 和一张小图。图能显示只证明静态路径正确，表单提交还需要真正处理请求的服务。

[Oracle · JDK 21 · jwebserver -b](https://docs.oracle.com/en/java/javase/21/docs/specs/man/jwebserver.html)

<span id="case-035-jep-321"></span>

### JEP 321 · HTTP 响应到手后，谁来消费正文

分别用字符串处理器和输入流处理器获取同一份小文件。第二种写法把流交给调用方，也把关闭和异常中断时的处理责任交了过去。

若读到第一个换行就结束，把响应流放在包住读取操作的 try-with-resources 中，与读到末尾的路径对照，确保提前返回也有清楚的清理动作。

服务器先发响应头，稍后才写正文。分别给 ofInputStream 和 ofString 计时，前者还要记下读到末尾的那一刻。

[Oracle · JDK 17 · BodyHandlers.ofInputStream / ofString](https://docs.oracle.com/en/java/javase/17/docs/api/java.net.http/java/net/http/HttpResponse.BodyHandlers.html)

## 目标环境多走了哪一段路

<span id="case-058-jep-418"></span>

### JEP 418 · Java 地址解析器的可替换边界

测试提供者可以把样本主机名映射到受控地址。分别观察正向与反向查询，并把“名字解析到了哪里”和后续服务是否接通分开记录。

让样本域名解析到回环地址，再连接本机一个未使用的端口。解析器可以给出完全正确的地址，随后的连接仍会失败。把这两项结果分行记录。

让测试解析器给两个名字返回同一地址。一次反查只交回一个名字，往返结果就未必能还原最初的输入。

[Oracle · JDK 21 · InetAddressResolverProvider](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/net/spi/InetAddressResolverProvider.html#system-wide-resolver)

<span id="case-049-jep-380"></span>

### JEP 380 · 同一台机器上的 Unix 域套接字

分别用部署时的实际账号启动两端，检查套接字所在目录的所有权，再试一次遗留旧套接字文件时的重启。

若客户端看到路径存在却连不上，先查明是否有进程在监听，再动文件。崩溃进程留下的路径与活跃监听器需要不同的恢复动作。

让两个本地进程分别打印实际使用的套接字路径。工作目录不同，相同的相对路径可能指到两个位置。

[Oracle · JDK 17 · UnixDomainSocketAddress.of](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/net/UnixDomainSocketAddress.html)

<span id="case-046-jep-373"></span>

### JEP 373 · UDP 的旧接口换实现后怎样验收

验收遥测接收程序，可以分别检查正常收包、接收超时和阻塞等待期间关闭套接字。只发一份成功报文很难覆盖后两条路径。

让本机发送端发出两个带标签的数据报后停下。先让接收端超时，再在另一轮由负责它的线程关闭套接字。记下结束原因，并检查停机流程确实等到了接收线程退出。

超时后再给同一套接字送一条短消息，检查它能否继续接收。关闭后的套接字不能靠重试恢复，这两种结局适合分开测。

[OpenJDK 15+36 · DatagramSocket.java · DatagramChannel](https://github.com/openjdk/jdk/blob/jdk-15%2B36/src/java.base/share/classes/java/net/DatagramSocket.java)

如果版本升级同时换了交付包，记下实际用到的启动命令。 [Java 程序在开发机能跑，交付后为什么打不开](/zh/reading/field-jdk-runtime/)
