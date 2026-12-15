---
title: "控制多模态会话中的附件预算"
description: "聊天没几句，附件已经带着全套行李来了。图片说明和原图可能需要不同的传输预算。先从附件清单计算实际字节数，遇到溢出或负长度就拒绝该清单。模型 token 预算另计。"
pubDate: "2026-10-28"
updatedDate: 2026-12-15
tags: ["Java", "AI", "Chat Sessions"]
---

> 系列编排日期为 2026-10-28，实际撰写并上线于 2026-12-12。

第一张图单独放得下，第二张也单独放得下，合在同一轮可能就超过了限制。按到达顺序逐张扣剩余额度，日志还能指出从哪张图开始放不下。

## 运行实验

将示例保存为 `SessionAttachments.java`，用 JDK 17 执行 `java SessionAttachments.java`。两个样例在本地运行，断言失败时程序会报出实际值。

```java
import java.util.*;

public class SessionAttachments {
  static boolean fits(List<Long> bytes, long cap) {
    if (cap < 0) return false;
    for (long n : bytes) {
      if (n < 0 || n > cap) return false;
      cap -= n;
    }
    return true;
  }

  public static void main(String[] args) {
    var actual1 = fits(List.of(4L, 6L), 10);
    if (!Objects.equals(actual1, true)) throw new AssertionError("case 1: " + actual1);
    System.out.println(actual1);
    var actual2 = fits(List.of(8L, 5L), 10);
    if (!Objects.equals(actual2, false)) throw new AssertionError("case 2: " + actual2);
    System.out.println(actual2);
  }
}
```

## 检查结果

```text
true
false
```

从容量中逐笔扣减，比累加全部长度更容易防止溢出。8 加 5 在容量 10 时会在第二笔失败。

## 压缩包能上传，展开后装得下吗

两张会话附件传输时各占四个单位，解码后各占九个。网关允许十个单位，处理器只留十六个。再加一个接近整数上界的组合，看看先求和再比较有什么隐患。

把下段加到上例 `main` 方法的右花括号之前，再运行同一个文件。 [下载全部 102 份完整示例与预期输出（ZIP）](/downloads/sakura-java-labs-20261215.zip)

```java
var wire = List.of(4L, 4L);
var decoded = List.of(9L, 9L);
System.out.println(fits(wire, 10));
System.out.println(fits(decoded, 16));
var huge = List.of(Long.MAX_VALUE, 1L);
long total = huge.get(0) + huge.get(1);
System.out.println((total <= 16) + " " + fits(huge, 16));
```

**新增输出**

```text
true
false
true false
```

上传总量八符合限制，解码后的十八超过预算。最后两个数相加超出长整数范围，回绕成负数，直接和十六比较竟然能过。原函数每次只从剩余额度中扣掉已经确认放得下的量。

实际处理时分开限制传输字节、解码后的像素或字节，以及同时处理的附件数。若解码后大小事先未知，边读取边累计并在超过限制时停止。

## 参考资料

- [按完整轮次裁剪聊天窗口](/zh/blog/java-session-turn-window/)
- 2026-10-23 · [Spring AI 2.1.0-RC1 · Release notes](https://spring.io/blog/2026/10/23/spring-ai-2-1-0-RC1-available-now/)

## 读后有感

把一个附件长度改成负数。直接累加会让剩余预算虚增；这种元数据错误应在下载附件之前暴露。

## 思考

附件压缩前后的字节数应该分别用于什么限制？
