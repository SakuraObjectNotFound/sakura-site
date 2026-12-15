---
title: "按码点比较字符串：Java 查询实验 codepoint-equal"
description: "表格里都像空白，先让 Saxon 数数再说。从 fn:codepoint-equal(fn:string(1),fn:string(1)) 开始，Saxon-HE 12.5 在 Java 17 上依次返回 1、1、0 项。"
pubDate: 2026-06-14
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:codepoint-equal(fn:string(1),fn:string(1))`。

运行下面的程序，先找输出中以 `items` 开头的行。3 条查询依次返回 1、1、0 个条目。每个值外面都加了方括号，空字符串也能在日志里看清。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:codepoint-equal(fn:string(1),fn:string(1))",
            "fn:codepoint-equal(\"aa\",fn:upper-case(\"aa\"))",
            "fn:codepoint-equal(\"abc\",())"
        };
        for (String query : queries) {
            var result = compiler.compile(query).load().evaluate();
            System.out.println("items = " + result.size());
            for (var item : result) {
                var type = item instanceof net.sf.saxon.s9api.XdmAtomicValue atom
                        ? "xs:" + atom.getTypeName().getLocalName()
                        : item.getClass().getSimpleName();
                System.out.println("  " + type + " = [" + item.getStringValue() + "]");
            }
        }
    }
}
```

## 对照结果的条目与顺序

```text
items = 1
  xs:boolean = [true]
items = 1
  xs:boolean = [false]
items = 0
```

复算时保留原文本的空白和 Unicode 拼法。拷贝输出到网页或日志后，空白折叠可能遮住差异；代码中的方括号可帮助定位起止边界。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/codepoint-equal.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/codepoint-equal.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [提取分隔符之前的文本：Java 查询实验 substring-before](/zh/blog/java-xquery-fn-substring-before/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

`fn:codepoint-equal("abc",())` 的结果是空序列。这里的 `items = 0` 很关键。即使一项的值为空字符串，Java 也会进一次循环，这条查询却一次也不进。

## 思考

回到 `fn:codepoint-equal(fn:string(1),fn:string(1))` 所在的这组查询。第 3 条查询若改为返回 `("")`，`count` 和 `exists` 各会给出什么结果？调用方能保留这两种空值的区别吗？
