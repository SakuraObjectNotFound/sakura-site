---
title: "读懂四个字节的设备报文"
description: "用定宽日志、位计数、无符号编号与 Base64 长度交叉核对同一组字节。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "JDK 17"]
draft: false
---

设备发来 `80 00 FF 01`。日志用十六进制写数，每两位是一字节。最前面的 `80` 写成二进制是 `10000000`，八个开关只亮了一个。末尾的 `01` 表示版本 1。

中间的 `00 FF` 是编号。约定高字节放前面，这叫大端。一个字节有 256 种取值，高位每加 1，编号就多 256。`FF` 是 15 × 16 + 15 = 255，整段算下来是 0 × 256 + 255 = 255。试着把两个字节互换，255 × 256 + 0 = 65280。开关没动，整份报文用带填充的标准 Base64 编码也照样占八个字符。

[下载 Java 17 实验包](/downloads/sakura-java-labs-20261215.zip)。解压后进入 `java-workshop-hex-log`，运行 `java Demo.java`，把结果和 `expected.txt` 比对。各节标出对应文件，节选代码所需的上下文在同目录的完整程序里。

<span id="case-java-workshop-hex-log"></span>

## 一段 123 能还原哪两个字节

我从设备日志读到 `123`，同事说前一字节是 1，我觉得是 12。两人都能写出完全匹配的发送端。问题出在日志丢掉了每个字段原来的宽度。

```java
import java.util.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"0","15","255"}) {
            System.out.println(HexFormat.of().toHexDigits((byte)Integer.parseInt(s)));
        }

        var hex = HexFormat.of();
        for (byte[] b : new byte[][]{{1, 0x23}, {0x12, 3}, {0, -1}}) {
            String loose = Integer.toHexString(b[0] & 255)
                + Integer.toHexString(b[1] & 255);
            String fixed = hex.formatHex(b);
            System.out.println(loose + " " + fixed + " "
                + Arrays.equals(b, hex.parseHex(fixed)));
        }
    }
}
```

```text
00
0f
ff
123 0123 true
123 1203 true
0ff 00ff true
```

宽度固定后，前两组分别以 01 和 12 开头。最后一组还有个容易被忽略的细节，按位与 255 能保留低八位，却不会替前导零占座。数值范围和字符宽度要分别约束。

我让回放测试同时验证文本长度等于字节数的两倍、解析后逐字节相同。只验长度会放过前后两个字节被调换的故障。

完整示例 · `java-workshop-hex-log/Demo.java`

<span id="case-java-workshop-bit-count"></span>

## 开关没动，为什么突然亮了二十五盏灯

设备只发一字节，值为十六进制 80。有人把接收缓冲区的 `byte` 直接交给统计函数。另一份日志先做无符号转换。两个人都坚称自己读的就是那一个字节。

```java
byte flags = (byte) 0x80;
int wide = flags;
int field = Byte.toUnsignedInt(flags);
System.out.println(Integer.toHexString(wide) + " " + Integer.bitCount(wide));
System.out.println(Integer.toHexString(field) + " " + Integer.bitCount(field));
System.out.println(Integer.bitCount(field ^ 0x81));
```

**完整程序输出的第 4 至 6 行**

```text
ffffff80 25
80 1
1
```

Java 的 `byte` 有正负，`0x80` 在里面读作 −128。把它直接装进 32 位的 `int`，为了仍然表示 −128，左边新增的 24 位全补成了 1。`bitCount` 把这些 1 也数了进去，合计 25。

`Byte.toUnsignedInt(flags)` 只保留设备发来的八位。也可以写成 `flags & 0xff`。把 `0xff` 想成低八位是 1、上面全是 0 的掩码，按位与以后，高处那些 1 就清掉了。要拼两个字节，可以先分别这样处理，再把高字节左移八位，给低字节腾地方。

最后一行换了问题。两次采样分别是 80 和 81，异或后只剩变化的最低位。若要统计本次新开的开关，再把变化位和新值按位与，便能排除刚关闭的位。

完整示例 · `java-workshop-bit-count/Demo.java`

<span id="case-java-workshop-unsigned-id"></span>

## 翻到第 2147483648 条，排序突然掉头

我把四个相邻区间里的编号一起排序。接口声明它们是无符号数，客户端却把游标存在普通整数里。最容易漏测的就是从最大正数跨向最高位为一的那一步。

```java
int[] ids = {0, Integer.MAX_VALUE, Integer.MIN_VALUE, -1};
java.util.Arrays.sort(ids);
for (int id : ids)
    System.out.println(Integer.toUnsignedString(id));
System.out.println(Integer.compareUnsigned(Integer.MIN_VALUE, Integer.MAX_VALUE));
```

**完整程序输出的第 4 至 8 行**

```text
2147483648
4294967295
0
2147483647
1
```

输出已经按无符号格式打印，顺序依然是有符号排序留下的顺序。最后一行的 1 表示跨过最高位后的编号理应更大。改打印方法只能修标签，无法回头改变比较时发生的事。

我会先把编号无损扩到长整数，再让排序、过滤下一页和生成游标使用同一数域。验收时把页长设为二，合并两页后逐项检查顺序和唯一性。

完整示例 · `java-workshop-unsigned-id/Demo.java`

<span id="case-java-workshop-base64-len"></span>

## 明明只多了一个字，为什么多占四格

导出器给头像摘要留了 8 个 ASCII 字符。测试用的 `ABCDEF` 正好能放下，换成三个汉字就溢出了。我会把字节数、编码和反推长度并排打印，先排除“字符数就是字节数”的误会。

```java
for (String s : new String[]{"A", "AB", "ABC", "ABCDEF", "一二三"}) {
    byte[] raw = s.getBytes(StandardCharsets.UTF_8);
    String b = Base64.getEncoder().encodeToString(raw);
    int pad = b.endsWith("==") ? 2 : b.endsWith("=") ? 1 : 0;
    System.out.println(raw.length + " " + b + " " + (b.length()/4*3-pad));
}
```

**完整程序输出的第 4 至 8 行**

```text
1 QQ== 1
2 QUI= 2
3 QUJD 3
6 QUJDREVG 6
9 5LiA5LqM5LiJ 9
```

每四格代表至多三个字节，末组缺几个字节就补几个等号。8 格只能容纳两组，原文上限是 6 字节。三个汉字在这里恰好各占 3 字节，需要第三组。反推公式要求输入已经过校验，拿脏字符串数等号可不能证明编码有效。

导出前我会测 5、6、7 字节，预期宽度为 8、8、12。若还要拼接前缀，先从字段宽度扣掉它，再把剩余格数向下取整到四的倍数。

完整示例 · `java-workshop-base64-len/Demo.java`　在该文件的目录里运行 `java "-Dfile.encoding=UTF-8" Demo.java`。末行开头应是 9。若是 15，先查文件编码，再查 Base64 的算法。

## 参考资料

- [Java SE 17 · HexFormat](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HexFormat.html)
- [Java SE 17 · Integer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Integer.html)
- [Java SE 17 · Base64](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Base64.html)

## 读后有感

写十六进制日志，最想偷懒的是省掉每个字节前头的零。那就试试，第一字节是 1，第二字节是 23，连起来 123。换成 12 和 3，嘿，还是 123。刚才省下的那个零，怕是得加班找回来。

## 思考

`hi` 和 `lo` 都是 Java 的 `byte`。把 `01 FF` 和 `FF 01` 分别送进 `((hi & 0xff) << 8) | lo`。有一行会算出负数。给低字节也补上掩码，再把同一行的两字节交换。三次各得多少？
