---
title: "用定宽十六进制记录单字节状态"
description: "状态码低于 16 时也要写两位，日志比较器才能按字节对齐。"
pubDate: 2026-12-08
firstPublished: 2026-12-12
updatedDate: "2026-12-18"
tags: ["Java", "JDK 17"]
featured: false
draft: false
---

收到一个字节 0xFF，协议日志里应占两格。若输出八个 F，日志已经把 byte 提升为 int 时补上的位也写进去了。

## Java 17 · `java Demo.java`

```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"0","15","255"}) {
            System.out.println(HexFormat.of().toHexDigits((byte)Integer.parseInt(s)));
        }
    }
}
```

**输出**

```text
00
0f
ff
```

## 一段 123 能还原哪两个字节

我从设备日志读到 `123`，同事说前一字节是 1，我觉得是 12。两人都能写出完全匹配的发送端。问题出在日志丢掉了每个字段原来的宽度。

[完整代码与输出](/downloads/sakura-java-labs-20261215.zip) · 以下片段放在 `main` 末尾。

```java
var hex = HexFormat.of();
for (byte[] b : new byte[][]{{1, 0x23}, {0x12, 3}, {0, -1}}) {
    String loose = Integer.toHexString(b[0] & 255)
        + Integer.toHexString(b[1] & 255);
    String fixed = hex.formatHex(b);
    System.out.println(loose + " " + fixed + " "
        + Arrays.equals(b, hex.parseHex(fixed)));
}
```

**新增输出**

```text
123 0123 true
123 1203 true
0ff 00ff true
```

宽度固定后，前两组分别以 01 和 12 开头。最后一组还有个容易被忽略的细节，按位与 255 能保留低八位，却不会替前导零占座。数值范围和字符宽度要分别约束。

我让回放测试同时验证文本长度等于字节数的两倍、解析后逐字节相同。只验长度会放过前后两个字节被调换的故障。

## 资料与延伸阅读

- [Java SE 17 · HexFormat](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HexFormat.html)
- [统计功能开关位图中的启用项](/zh/blog/java-workshop-bit-count/)
- [Java SE 17 · 2021-09-14](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/module-summary.html)
- [金额作为 Map 键时的尾零](/zh/blog/java-workshop-money-key/)
- [2026-12 教程归档](/zh/blog/month/2026-12/)

## 读后有感

转换为 byte 只保留低八位，协议输入超界时应先校验。

## 思考

一条日志只写了 f，另一条写 0f。拼接多个字节时，少写的那个零会让哪一步变得含糊？
