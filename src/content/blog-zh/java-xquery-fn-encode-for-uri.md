---
title: "编码 URI 的数据部分：Java 查询实验 encode-for-uri"
description: "几轮点名人数没变，细看结果才有意思。从 (fn:encode-for-uri(\"examples example\")) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"examples%20example\" → \"examples%2Fexample\" → \"examples%27example\"。"
pubDate: 2026-04-04
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `(fn:encode-for-uri("examples example"))`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "(fn:encode-for-uri(\"examples example\"))",
            "(fn:encode-for-uri(\"examples/example\"))",
            "(fn:encode-for-uri(\"examples'example\"))"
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
  xs:string = [examples%20example]
items = 1
  xs:string = [examples%2Fexample]
items = 1
  xs:string = [examples%27example]
```

把表达式本身与结果如何送回 Java 分开验证。先在查询层检查所需的顺序和数量，再决定业务对象需要单值、列表还是可空字段。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/encode-for-uri.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/encode-for-uri.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [从时刻中取小时：Java 查询实验 hours-from-time](/zh/blog/java-xquery-fn-hours-from-time/)
- [2026-04 教程归档](/zh/blog/month/2026-04/)

## 读后有感

`(fn:encode-for-uri("examples example"))` 给出一个字符串。把结果 `examples%20example` 按 Unicode 码点逐个数，一共有 18 个。记录时我会把字符数和 `items = 1` 分开，免得把字符串长度当作序列长度。

## 思考

对第一项 `examples%20example` 分别做 `string-length` 和 `count`，结果会一样吗？把它替换成空字符串再算一次呢？
