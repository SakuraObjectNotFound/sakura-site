---
title: "在 Java 中转换Base64 二进制值：Java 查询实验 base64Binary"
description: "在 Java 17 中用 Saxon-HE 12.5 在 Java 中转换Base64 二进制值。本例并排记录每次查询返回的条目数量和内容，跟踪 base64Binary 在不同输入上的结果。"
pubDate: 2026-11-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

资料归档日为 2026-11-04，本文首次发布于 2026-12-12。

读取查询结果时，空序列与含一个空串的序列会在打印时看起来相像。本例把条目数和每项的字符串值分别输出。第一项查询是 `xs:base64Binary(xs:hexBinary("01020304"))`。

## 在 JVM 里运行这些查询
安装 JDK 17 和 JBang，把下面代码保存为 `Demo.java`，在所在目录运行 `jbang Demo.java`。文件顶部的坐标指定依赖版本，首次运行需要下载依赖。
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "xs:base64Binary(xs:hexBinary(\"01020304\"))",
            "xs:hexBinary(xs:base64Binary(\"AQIDBA==\"))",
            "xs:base64Binary(xs:hexBinary(\"aabbcc\"))"
        };
        for (String query : queries) {
            var result = compiler.compile(query).load().evaluate();
            System.out.println("items = " + result.size());
            for (var item : result) {
                System.out.println("  value = [" + item.getStringValue() + "]");
            }
        }
    }
}
```

## 对照结果的条目与顺序

```text
items = 1
  value = [AQIDBA==]
items = 1
  value = [01020304]
items = 1
  value = [qrvM]
```

先写出调用方允许的基数，再检查实际的类型。空序列、一个空串、一个布尔假值在后续调用中的行为各不相同，即使界面把它们显示为空。

样本取自下方固定提交里的 QT3 用例。验证时也执行了这些用例提供的结果断言。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · xs/base64Binary.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/xs/base64Binary.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [在 Java 中转换规范化字符串：Java 查询实验 normalizedString](/zh/blog/java-xquery-xs-normalizedstring/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感
第一组返回 `["AQIDBA=="]`，第二组是 `["01020304"]`。我会把这两种结果分别送到 Java 调用方，检查它是否在取首项、连接文本或计数时改变了原有含义。

## 思考
如果下游只保存一个字符串，还需要保存哪些类型、顺序或条目数量信息才能恢复本例的差异？
