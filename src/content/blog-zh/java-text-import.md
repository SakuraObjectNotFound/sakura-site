---
title: "导入一份通讯录，怎样保住空列、重音和原始姓名"
description: "用末尾空字段、组合字符和区域设置排查导入后的行数与重名。"
pubDate: "2026-12-22"
updatedDate: "2026-12-26"
firstPublished: "2026-12-22"
tags: ["Java", "JDK 17"]
draft: false
---

试着往通讯录里导入两张名片，编号 7 和 8，昵称看起来都叫 José。用 Java 写测试输入，第一行用 `"7,Jos\u00e9,"`，第二行用 `"8,Jose\u0301, "`。把它们当 Java 字符串读出来，再写进文件。

第一行的 é 只用一个 Unicode 编号，末尾逗号后什么都没有。第二行先写 e，再附上重音，最后一个逗号后还留了一个空格。把文件连续导入两次，分开数读取了几行、认出了几位有效联系人、还有几对重名要人来核。若允许带引号的逗号或跨行备注，就交给 CSV 解析器。

[下载 Java 17 实验包](/downloads/sakura-java-labs-20261215.zip)。解压后进入 `java-workshop-lines`，运行 `java Demo.java`，把结果和 `expected.txt` 比对。各节标出对应文件，节选代码所需的上下文在同目录的完整程序里。

<span id="case-java-workshop-lines"></span>

## 最后一次按回车，会多存一条备注吗

一位编辑说文本框里有三行，预览却只显示两行。我用空方括号标出没有内容的位置，分别数逻辑行和分隔符切出的槽位。

```java
class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"a\n","a\n\n",""}) {
            System.out.println(s.lines().count());
        }

        for (String s : new String[]{"x\r\n", "x\r\n\r\n", "", "\n"}) {
            String marked = s.lines().map(x -> "[" + x + "]")
                .collect(java.util.stream.Collectors.joining());
            System.out.println(s.lines().count() + "/" + s.split("\\R", -1).length
                + " <" + marked + ">");
        }
    }
}
```

```text
1
2
0
1/2 <[x]>
2/3 <[x][]>
0/1 <>
1/2 <[]>
```

第二个回车换行对结束了一条空行。末尾那处可继续输入的光标位置却没有再贡献一条逻辑行。空字符串更能看出区别，行流没有元素，保留尾部空值的分割结果仍有一个槽。

我让预览器按行展示，同时把原始换行保留给导出。若产品还接收 Unicode 行分隔符，另加一组样本，正则 `\\R` 所识别的换行范围更广。

完整示例 · `java-workshop-lines/Demo.java`

<span id="case-java-workshop-csv-tail"></span>

## 两列半的文件该补空还是退回

导入约定里三列依次是编号、昵称和备注。空备注表示清除原值，旧版本只有两列，沿用原备注。如果读入时立刻给短行补空，升级当天就可能把老客户的备注一起擦掉。

```java
for (String row : new String[]{"7,A", "7,A,", "7,,ok", "7,\"A,B\",ok"}) {
    String[] c = row.split(",", -1);
    String op = switch (c.length) {
        case 2 -> "keep";
        case 3 -> c[2].isEmpty() ? "clear" : "replace";
        default -> "review";
    };
    System.out.println(c.length + " " + op);
}
```

**完整程序输出的第 4 至 7 行**

```text
2 keep
3 clear
3 replace
4 review
```

前两行只差一个逗号，操作却相反。第三行的空昵称仍要占一格，否则备注会被当作昵称。末行带引号的逗号是刻意送来的反例，简单切分把它当成了第四列。

我只在明确禁止字段内逗号的格式里用这段代码。若输入允许引号、转义或跨行备注，先让符合文件约定的 CSV 解析器还原一整条记录，再决定保留、清除还是替换。

完整示例 · `java-workshop-csv-tail/Demo.java`

<span id="case-java-workshop-blank"></span>

## 光标走了一格，姓名栏还是空的

网页把一串不换行空格粘进必填栏时，红色提示消失了。我会先把第一个码点写成十六进制，再决定哪些空格在这个字段里可以单独算作内容。

```java
for (String s : new String[]{"\u00a0", "\u2003", "\u200b", "A\u00a0B"}) {
    boolean empty = s.codePoints().allMatch(c ->
        Character.isWhitespace(c) || Character.isSpaceChar(c));
    System.out.printf("U+%04X %b %b%n", s.codePointAt(0), s.isBlank(), empty);
}
```

**完整程序输出的第 4 至 7 行**

```text
U+00A0 false true
U+2003 true true
U+200B false false
U+0041 false false
```

第二列取 Java 的空白定义。第三列额外接受 Unicode 空格类别，因此第一行翻转了。零宽空格仍然没有通过这两个谓词，视觉上看不到的字符未必归入空格类别。最后一行开头有 A，整串自然有内容。

我把“整栏只有间隔符”与“姓名内部允许间隔符”分开验收。若产品还要拦截单独的零宽空格，就给这个码点补一条明确规则，切忌顺手删除所有格式字符。

完整示例 · `java-workshop-blank/Demo.java`

<span id="case-java-workshop-codepoints"></span>

## 一个表情要占几个退格键

搜索框里依次放一杯茶、一个拆开写的 é、一个带肤色的手势，再放两个普通字母作对照。要截第一个字做头像，截到哪儿才算一个？

```java
var cluster = java.util.regex.Pattern.compile("\\X");
for (String s : new String[]{"🍵", "e\u0301", "👍🏽", "ab"}) {
    int points = s.codePointCount(0, s.length());
    long groups = cluster.matcher(s).results().count();
    System.out.println(s.length() + " " + points + " " + groups);
}
```

**完整程序输出的第 4 至 7 行**

```text
2 1 1
2 2 1
4 2 1
2 2 2
```

先看三列各自数什么。第一列是 Java 字符串占的 UTF-16 单元数，第二列数码点，也就是一个个 Unicode 编号。第三列让正则把通常一起显示的部分算作一组，叫扩展字素簇。

第一行的茶杯只用一个编号，却占两个 UTF-16 单元。第二行的字母和重音、第三行的手势和肤色都用了两个编号，截到第一个就停，各会少掉一部分。末行 `ab` 也是两个编号，这回才该分开。

我会用第一个匹配的结束位置截头像，再按编码后的字节数检查上传限制。字素边界适合做这项交互约定，屏幕像素宽度仍得由选定字体实际排版。

完整示例 · `java-workshop-codepoints/Demo.java`　在该文件的目录里运行 `java "-Dfile.encoding=UTF-8" Demo.java`。若首行本应是 1 却看到 2，先检查源码是否以 UTF-8 保存。

<span id="case-java-workshop-nfc"></span>

## 搜到了，为什么高亮少涂一个重音

在第二张名片的 e 和重音后面加个感叹号。原文从 0 开始编号，0 是 e，1 是重音，2 才是感叹号。建索引时用 NFC 规范化，这里的 e 和重音就合成了一个 é。照着索引里的位置回原文去涂颜色，能涂中感叹号吗？

```java
String raw = "e\u0301!";
String key = Normalizer.normalize(raw, Normalizer.Form.NFC);
System.out.println(raw.indexOf('!') + " " + key.indexOf('!'));
System.out.println((int) raw.charAt(key.indexOf('!')));
System.out.println(key.startsWith("e") + " " + key.startsWith("é"));
```

**完整程序输出的第 4 至 6 行**

```text
2 1
769
false true
```

索引中的感叹号在位置 1，把这个位置照搬回原文，读到的却是十进制 769，也就是附加重音 U+0301。第三行还说明，合成后的 é 仍保留重音，只做规范化不会顺便实现忽略重音的搜索。

短标题可以在同一份规范化文本里查找和展示。必须逐字保留原稿时，我会给索引片段附上原文区间，并用一组重音前后都有命中的句子验收。

完整示例 · `java-workshop-nfc/Demo.java`　在该文件的目录里运行 `java "-Dfile.encoding=UTF-8" Demo.java`。

<span id="case-java-workshop-locale-key"></span>

## 同一批索引，在两台机器上各写一次

索引器写入商品键，查询服务再用相同的字母查找。我不改机器设置，在一次进程里显式传入两种地区。这样能把默认环境的影响从数据库问题里剥离出来。

```java
var tr = Locale.forLanguageTag("tr");
String input = "INVOICE";
String fixed = input.toLowerCase(Locale.ROOT);
String local = input.toLowerCase(tr);
System.out.println(fixed.equals(local));
System.out.printf("U+%04X U+%04X%n", fixed.codePointAt(0), local.codePointAt(0));
System.out.println(local.toLowerCase(Locale.ROOT).equals(fixed));
```

**完整程序输出的第 4 至 6 行**

```text
false
U+0069 U+0131
false
```

土耳其语里的大写 I 在这里对应不带点的小写字母。第三行是我最在意的一行，已经转成小写的旧键再走一次根地区转换，丢掉的差别没有回来。只修查询服务会留下难以命中的旧数据。

我会保留原始标识，从原值重建协议键，切换前列出新键冲突。界面里展示给用户的名字仍按相应语言排版，索引的规矩别顺手带到称呼上。

完整示例 · `java-workshop-locale-key/Demo.java`

## 参考资料

- [Java SE 17 · String](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html)
- [Java SE 17 · Normalizer](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/text/Normalizer.html)
- [Java SE 17 · Locale](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Locale.html)

## 读后有感

两个写法的 é 都能搜到，挺贴心。替我把两张名片也并成一张，热心得有点过头了。万一明天要回信，抬头怎么写，我还想照着人家递来的那张名片抄。

## 思考

两条记录同名、同公司，连电话也一样。仔细看，留的都是公司总机。把两张原始名片摊开，还有什么值得核对？缺了那条线索，通讯录该自动合并吗，还是先保留两条记录？
