---
title: "把国际化资源标识转为 URI：Java 查询实验 iri-to-uri"
description: "在 Java 17 中用 Saxon-HE 12.5 把国际化资源标识转为 URI。本例并排记录每次查询返回的条目数量和内容，跟踪 iri-to-uri 在不同输入上的结果。"
pubDate: 2026-11-03
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `iri-to-uri(xs:untypedAtomic("a string"))`。

运行下面的程序，先找输出中以 `items` 开头的行。每条查询都返回 1 个条目。每个值外面都加了方括号，空字符串也能在日志里看清。

## 在 JVM 里运行这些查询
把代码存为 `Demo.java`，在 JDK 17 环境下运行 `jbang Demo.java`。首次运行时，JBang 会按文件开头列出的版本下载依赖。
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "iri-to-uri(xs:untypedAtomic(\"a string\"))",
            "fn:iri-to-uri(\"example&amp;example\")",
            "fn:iri-to-uri(\"example-example\")"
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
  value = [a%20string]
items = 1
  value = [example&example]
items = 1
  value = [example-example]
```

把表达式本身与结果如何送回 Java 分开验证。先在查询层检查所需的顺序和数量，再决定业务对象需要单值、列表还是可空字段。

样本取自下方固定提交里的 QT3 用例。验证时也执行了这些用例提供的结果断言。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/iri-to-uri.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/iri-to-uri.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [从时长中取小时：Java 查询实验 hours-from-duration](/zh/blog/java-xquery-fn-hours-from-duration/)
- [2026-11 教程归档](/zh/blog/month/2026-11/)

## 读后有感
第一组返回 `["a%20string"]`，第二组是 `["example&example"]`。我会把这两种结果分别送到 Java 调用方，检查它是否在取首项、连接文本或计数时改变了原有含义。

## 思考
如果下游只保存一个字符串，还需要保存哪些类型、顺序或条目数量信息才能恢复本例的差异？
