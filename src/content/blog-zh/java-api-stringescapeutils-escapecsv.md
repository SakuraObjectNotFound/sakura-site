---
title: "处理 CSV 单字段的引号（StringEscapeUtils.escapeCsv）"
description: "用 Apache Commons Text 1.13.0 试一次，StringEscapeUtils.escapeCsv(\"foo,bar\") 得到 \"foo,bar\"，StringEscapeUtils.escapeCsv(\"foo.bar\") 得到 foo.bar。这两个调用看着像双胞胎，返回值也像吗？"
pubDate: 2026-02-25
firstPublished: 2026-12-12
updatedDate: 2026-12-12
tags: ["Java", "Apache Commons Text"]
featured: false
draft: false
---

`StringEscapeUtils.escapeCsv("foo,bar")` 得到 `"foo,bar"`，而 `StringEscapeUtils.escapeCsv("foo.bar")` 得到 `foo.bar`。升级依赖后，先把这两次调用的结果和原来的输出逐项对照。

## 运行 StringEscapeUtils.escapeCsv
```java
//DEPS org.apache.commons:commons-text:1.13.0
import java.util.Arrays;
import org.apache.commons.text.StringEscapeUtils;

class Demo {
    static void show(Object value) {
        System.out.println(Arrays.deepToString(new Object[]{value}));
    }

    public static void main(String[] args) {
        java.util.Locale.setDefault(java.util.Locale.ROOT);
        show(StringEscapeUtils.escapeCsv("foo,bar"));
        show(StringEscapeUtils.escapeCsv("foo.bar"));
        show(StringEscapeUtils.escapeCsv("foo\"bar"));
        show(StringEscapeUtils.escapeCsv("foo,barx"));
    }
}
```

## 逐行核对返回值

```text
["foo,bar"]
[foo.bar]
["foo""bar"]
["foo,barx"]
```

最后一行是本站追加的对照。原调用 `StringEscapeUtils.escapeCsv("foo,bar")` 改为 `StringEscapeUtils.escapeCsv("foo,barx")` 后，返回 `"foo,barx"`。

## 资料与延伸阅读
- [2024 · Apache Commons Text · StringEscapeUtilsTest.java](https://github.com/apache/commons-text/blob/rel/commons-text-1.13.0/src/test/java/org/apache/commons/text/StringEscapeUtilsTest.java)
- [测试样例来源与许可](/labs/fixture-notices.txt)
- [解开脚本字符串里的转义（StringEscapeUtils.unescapeEcmaScript）](/zh/blog/java-api-stringescapeutils-unescapeecmascript/)
- [2026-02 教程归档](/zh/blog/month/2026-02/)

## 读后有感

`StringEscapeUtils.escapeCsv("foo,bar")` 返回 `"\"foo,bar\""`，长度为 9。再看 `StringEscapeUtils.escapeCsv("")`，结果是 `""`，长度为 0。把结果夹在方括号里打印，再核对 `length()`，空白字符就不容易漏掉了。

## 思考

把 `StringEscapeUtils.escapeCsv` 用在自己的数据里，哪一种输入必须与 `"foo,bar"` 对应的情况分开处理？
