---
title: "Java 字符串没超长，UTF-8 消息为什么被退回？"
description: "消息队列按字节限长，界面的字符计数却把汉字记作一个单位。"
pubDate: 2026-10-11
firstPublished: 2026-12-12
updatedDate: "2026-12-26"
tags: ["技术长文", "Java", "JDK 17"]
featured: false
draft: false
---

消息只剩两个字节的额度，编辑器里还能键入一个“茶”字。发送时它需要三个 UTF-8 字节，已经超限。

## 先把三个字符串分别称重

新建一个目录，把下面的代码以 UTF-8 保存成 `Demo.java`。在该目录打开终端，先用 `java -version` 确认 JDK 17，再执行 `java "-Dfile.encoding=UTF-8" Demo.java`。第一行量 `ab`，第二行量 `中`，最后量的是茶杯表情 `🍵`。若后两行都成了 6，编译器可能已经把源码里的中文和表情读错了。

```java
import java.nio.charset.*;

class Demo {
    public static void main(String[] args) {
        for (String s : new String[]{"ab","中","🍵"}) {
            System.out.println(s.getBytes(StandardCharsets.UTF_8).length);
        }
    }
}
```

**输出**

```text
2
3
4
```

## 同一杯茶，在三个柜台有三个长度

把队列的限制改成六个字节，编辑器里输入「中🍵」。假设有人在接口层写了一个看起来很稳妥的条件，字符串长度不超过六就收。Java 的 `String.length()` 在这里返回 3，`codePointCount` 对整串返回 2，UTF-8 编码却要 7 个字节。三个柜台都算对了，大家拿的尺子不同。

我给这类字段写接口说明时，会先明确限制发生在哪一层。昵称编辑器可能关心屏幕上能看到的字，Java 的下标按 UTF-16 代码单元走，写入消息时关心的又是字节。连「一个看得见的字」也可能包含几个码点。字母 e 后面加一个组合重音，通常看起来像一个字。单独编码的 é 也是一个字，两种写法在 UTF-8 中却分别需要三个和两个字节。

## 在哪一步称重

我们给本站助手组装请求时，把问题、证据和指令打包进消息列表。限制施加在消息列表序列化后的 UTF-8 字节上。我特别在意这个位置，因为只检查用户输入，最容易漏掉系统指令和证据。若上游限制针对整个 HTTP 请求体，最终还得把模型名和其他参数也一起称。

下面再做一个小实验。把代码保存为 `Wire.java`，用 JDK 17 运行 `java "-Dfile.encoding=UTF-8" Wire.java`。为了让每一个字节都能数出来，这里只用了固定字面量。真实输入交给 JSON 库处理。

```java
import java.nio.charset.StandardCharsets;

class Wire {
    public static void main(String[] args) {
        String text = "中🍵";
        String json = "{\"m\":\"中🍵\"}";
        String escaped = "{\"m\":\"\\u4e2d\\ud83c\\udf75\"}";
        System.out.println(text.length());
        System.out.println(text.codePointCount(0, text.length()));
        for (String value : new String[]{text, json, escaped}) {
            System.out.println(value.getBytes(StandardCharsets.UTF_8).length);
        }
    }
}
```

前三行的 3、2、7 分别是 UTF-16 代码单元数、码点数和 UTF-8 字节数。再数一数空消息 `{"m":""}`。两只花括号、四个引号、一个 m、一个冒号，正好八个字节。

第四行直接装入文字，`8 + 3 + 4 = 15`。第五行把汉字写成一段六字节的转义，茶杯写成两段，`8 + 6 + 12 = 26`。两份消息读回来，`m` 的值一模一样，发送前却差了十一个字节。

## 超限时该舍掉谁

如果这是用户刚写好的留言，我倾向于拒绝并保留草稿，显示当前字节数和限制。默默切掉结尾，可能刚好切掉一句话的「不」。如果是检索结果的预览，业务通常允许省略。此时先给标题、出处和省略号留位置，再沿着完整文本边界缩短候选段落，重新序列化测量。

别对最终 JSON 字节数组直接切一刀。刀口可能落在多字节字符中间，也可能把末尾的引号和括号一起扔掉。按码点走能照顾完整的补充平面字符，仍可能把组合重音拆散。要保留用户眼里的完整字符，需要按字素簇分段，并用你的运行时实际支持的 Unicode 版本试过目标样例。

在消息队列前还要问一句，限制是否包括键、头部、批次封装或压缩后的长度？如果生产者和服务端对这个问题给出不同答案，单元测试就算逐字节正确也可能在边界失败。

## 一份可以交给下一位维护者的测试

我会留下三类输入。第一类刚好等于边界，第二类只多一个 ASCII 字节，第三类显示相同但采用不同的 Unicode 表示。再给每一类套上真正的序列化配置，用同一份待发送字节数组做检查和发送。这样，以后有人升级库、打开非 ASCII 转义，测试会在发布前准确指出哪条消息长胖了。

[Java 17 字符串](https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html) · [Unicode 字素边界](https://www.unicode.org/reports/tr29/) · [JSON 字符串规则](https://www.rfc-editor.org/rfc/rfc8259.html) · [搜索词里的组合重音](/zh/blog/java-text-import/#case-java-workshop-nfc)

## 资料与延伸阅读
- [从二分查找的负值还原插入点](/zh/blog/java-lookup-boundaries/#case-java-workshop-binary-search)
- [2026-10 教程归档](/zh/blog/month/2026-10/)

## 读后有感

“茶”还能打进去，发不出去。只剩两个字节，输入框要是直说“还差一个”，我也就认了。偏偏它说还能写一个字。这杯茶好不容易端到发送按钮，又得原路端回来。

## 思考

整条 JSON 最多 12 个 UTF-8 字节，仍用文中占 8 字节的空外壳。正文只写一个“茶”。直接写汉字和把它写成一段 6 字节的 JSON 转义，哪份发得出去？两份解析出来一样，为什么不能等解析完再验？
