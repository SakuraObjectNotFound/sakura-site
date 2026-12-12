---
title: "规范化 Unicode 文本：Java 查询实验 normalize-unicode"
description: "在 Java 17 中用 Saxon-HE 12.5 规范化 Unicode 文本。本例并排记录每次查询返回的条目数量和内容，跟踪 normalize-unicode 在不同输入上的结果。"
pubDate: 2026-02-28
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `normalize-unicode('Nothing to normalize.', 'nFc')`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "normalize-unicode('Nothing to normalize.', 'nFc')",
            "normalize-unicode(\"f oo\", \"NFC\") eq \"f oo\"",
            "fn:lower-case(fn:normalize-unicode(\"NORMALIZEDSTRING\"))"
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
  value = [Nothing to normalize.]
items = 1
  value = [true]
items = 1
  value = [normalizedstring]
```

复算时保留原文本的空白和 Unicode 拼法。拷贝输出到网页或日志后，空白折叠可能遮住差异；代码中的方括号可帮助定位起止边界。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/normalize-unicode.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/normalize-unicode.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [反向排列序列：Java 查询实验 reverse](/zh/blog/java-xquery-fn-reverse/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感
第一组返回 `["Nothing to normalize."]`，第二组是 `["true"]`。我会把这两种结果分别送到 Java 调用方，检查它是否在取首项、连接文本或计数时改变了原有含义。

## 思考
第一个结果打印为 `Nothing to normalize.`。如果调用方只比较文本，同样拼写的 `xs:string` 会通过检查吗？怎样用 `instance of` 核对原始类型？
