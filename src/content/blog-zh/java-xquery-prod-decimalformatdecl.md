---
title: "声明十进制格式：Java 查询实验 DecimalFormatDecl"
description: "计数这场比赛平局，别漏看类型栏。从 DecimalFormatDecl 开始，Saxon-HE 12.5 每轮返回一项，值依次为 \"-26,931.4\" → \"+26,931.4\"。"
pubDate: 2026-06-17
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "XQuery", "Saxon"]
featured: false
draft: false
---

先看第一条查询 `declare default decimal-format digit="!" pattern-separator="\"; format-number(-26931.4,'!!!,!!!.!!!')`。

## 在 JVM 里运行这些查询
```java
//DEPS net.sf.saxon:Saxon-HE:12.5
import net.sf.saxon.s9api.Processor;

class Demo {
    public static void main(String[] args) throws Exception {
        java.util.TimeZone.setDefault(java.util.TimeZone.getTimeZone("UTC"));
        var compiler = new Processor(false).newXQueryCompiler();
        String[] queries = {
            "declare default decimal-format digit=\"!\" pattern-separator=\"\\\";\n        format-number(-26931.4,'!!!,!!!.!!!')",
            "declare default decimal-format digit=\"!\" pattern-separator=\"\\\";\n        format-number(26931.4,'+!!!,!!!.!!!\\-!!,!!!.!!!')"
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
  xs:string = [-26,931.4]
items = 1
  xs:string = [+26,931.4]
```

复算时保留原文本的空白和 Unicode 拼法。拷贝输出到网页或日志后，空白折叠可能遮住差异；代码中的方括号可帮助定位起止边界。

## 资料与延伸阅读
- [2025-10-28 · W3C QT3 · prod/DecimalFormatDecl.xml](https://github.com/w3c/qt3tests/blob/4c2f350fc8f06334ff919d3690c922b74ded9492/prod/DecimalFormatDecl.xml)
- [2017-03-21 · XQuery 3.1](https://www.w3.org/TR/2017/REC-xquery-31-20170321/)
- [样例署名与许可](/labs/fixture-notices.txt)
- [组织元素内容：Java 查询实验 DirElemContent](/zh/blog/java-xquery-prod-direlemcontent/)
- [2026-06 教程归档](/zh/blog/month/2026-06/)

## 读后有感

`declare default decimal-format digit="!" pattern-separator="\"; format-number(-26931.4,'!!!,!!!.!!!')` 给出一个字符串。把结果 `-26,931.4` 按 Unicode 码点逐个数，一共有 9 个。记录时我会把字符数和 `items = 1` 分开，免得把字符串长度当作序列长度。

## 思考

对第一项 `-26,931.4` 分别做 `string-length` 和 `count`，结果会一样吗？把它替换成空字符串再算一次呢？
