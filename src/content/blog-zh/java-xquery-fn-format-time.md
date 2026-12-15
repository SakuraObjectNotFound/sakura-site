---
title: "按图样输出时间：Java 查询实验 format-time"
description: "几轮点名人数没变，细看结果才有意思。从 format-time(xs:time('12:01:01.133'), \"[f,2-4]\") 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"133\" → \"13\" → \"135000\"。"
pubDate: 2026-02-05
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `format-time(xs:time('12:01:01.133'), "[f,2-4]")`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "format-time(xs:time('12:01:01.133'), \"[f,2-4]\")",
            "format-time(xs:time('12:01:01.133'), \"[f,*-2]\")",
            "format-time(xs:time('12:01:01.135'), \"[f,6-*]\")"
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
  xs:string = [133]
items = 1
  xs:string = [13]
items = 1
  xs:string = [135000]
```

复算时保留原文本的空白和 Unicode 拼法。拷贝输出到网页或日志后，空白折叠可能遮住差异；代码中的方括号可帮助定位起止边界。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · fn/format-time.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/fn/format-time.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [从日期中取月份：Java 查询实验 month-from-date](/zh/blog/java-xquery-fn-month-from-date/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

`format-time(xs:time('12:01:01.133'), "[f,2-4]")` 给出一个字符串。把结果 `133` 按 Unicode 码点逐个数，一共有 3 个。记录时我会把字符数和 `items = 1` 分开，免得把字符串长度当作序列长度。

## 思考

对第一项 `133` 分别做 `string-length` 和 `count`，结果会一样吗？把它替换成空字符串再算一次呢？
