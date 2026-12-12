---
title: "按图样输出数值：Java 查询实验 format-number"
description: "在 Java 17 中用 Saxon-HE 12.5 按图样输出数值。本例并排记录每次查询返回的条目数量和内容，跟踪 format-number 在不同输入上的结果。"
pubDate: 2026-04-06
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:format-number(12345.678, 'end9.9999e99end')`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:format-number(12345.678, 'end9.9999e99end')",
            "format-number(2392.14*36.58,'000,000.000000')",
            "fn:format-number(12345.678, '9.9999e99end')"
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
  value = [end1.2346e04end]
items = 1
  value = [087,504.481200]
items = 1
  value = [1.2346e04end]
```

复算时保留原文本的空白和 Unicode 拼法。拷贝输出到网页或日志后，空白折叠可能遮住差异；代码中的方括号可帮助定位起止边界。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/format-number.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/format-number.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [编码 URI 的数据部分：Java 查询实验 encode-for-uri](/zh/blog/java-xquery-fn-encode-for-uri/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感
第一组返回 `["end1.2346e04end"]`，第二组是 `["087,504.481200"]`。我会把这两种结果分别送到 Java 调用方，检查它是否在取首项、连接文本或计数时改变了原有含义。

## 思考
第一个结果打印为 `end1.2346e04end`。如果调用方只比较文本，同样拼写的 `xs:string` 会通过检查吗？怎样用 `instance of` 核对原始类型？
