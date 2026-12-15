---
title: "拼接字符串：Java 查询实验 concat"
description: "同样的条目数，能放心用同一个类型接吗？从 fn:concat(xs:short(\"32767\"),xs:short(\"-32768\")) 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"32767-32768\" → \"-5324-32768\" → \"-32768-5324\"。"
pubDate: 2026-02-19
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `fn:concat(xs:short("32767"),xs:short("-32768"))`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "fn:concat(xs:short(\"32767\"),xs:short(\"-32768\"))",
            "fn:concat(xs:short(\"-5324\"),xs:short(\"-32768\"))",
            "fn:concat(xs:short(\"-32768\"),xs:short(\"-5324\"))"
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
  xs:string = [32767-32768]
items = 1
  xs:string = [-5324-32768]
items = 1
  xs:string = [-32768-5324]
```

把表达式本身与结果如何送回 Java 分开验证。先在查询层检查所需的顺序和数量，再决定业务对象需要单值、列表还是可空字段。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/concat.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/concat.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [查出值出现的位置：Java 查询实验 index-of](/zh/blog/java-xquery-fn-index-of/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

`fn:concat(xs:short("32767"),xs:short("-32768"))` 给出一个字符串。把结果 `32767-32768` 按 Unicode 码点逐个数，一共有 11 个。记录时我会把字符数和 `items = 1` 分开，免得把字符串长度当作序列长度。

## 思考

对第一项 `32767-32768` 分别做 `string-length` 和 `count`，结果会一样吗？把它替换成空字符串再算一次呢？
